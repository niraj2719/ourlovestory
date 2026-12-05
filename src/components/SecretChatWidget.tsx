"use client";

import { useEffect, useRef, useState } from "react";
import {
  Lock,
  MessageCircleHeart,
  Paperclip,
  Phone,
  PhoneOff,
  Send,
  Smile,
  Trash2,
  Video,
  X,
} from "lucide-react";
import {
  addIceCandidateDoc,
  answerCallDoc,
  createCallDoc,
  deleteChatMessage,
  endCallDoc,
  sendChatMessage,
  subscribeCallDoc,
  subscribeChatMessages,
  subscribeIceCandidates,
  subscribeIncomingCalls,
} from "@/lib/coupleService";
import { compressImageToDataUrl } from "@/lib/hearts";
import { getFirebaseDb } from "@/lib/firebase";
import type {
  CallSession,
  ChatMessage,
  CoupleRole,
  SyncBackend,
} from "@/types/scrapbook";

const QUICK_EMOJIS = [
  "❤️",
  "😘",
  "🥰",
  "😍",
  "💕",
  "💋",
  "🌹",
  "🥺",
  "✨",
  "🤗",
  "🎉",
  "😂",
];

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
  ],
};

interface SecretChatWidgetProps {
  activeRole: CoupleRole | null;
  onAssignRole: (role: CoupleRole) => void;
}

export function SecretChatWidget({
  activeRole,
  onAssignRole,
}: SecretChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [selectedSender, setSelectedSender] = useState<CoupleRole | null>(
    activeRole
  );
  const [pinError, setPinError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [syncMode, setSyncMode] = useState<SyncBackend>("local");
  const [textInput, setTextInput] = useState("");
  const [emojiOpen, setEmojiOpen] = useState(false);

  // WebRTC call state
  const [incomingCall, setIncomingCall] = useState<CallSession | null>(null);
  const [activeCallId, setActiveCallId] = useState<string | null>(null);
  const [callMode, setCallMode] = useState<"voice" | "video" | null>(null);
  const [callStatusText, setCallStatusText] = useState<string>("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const callUnsubsRef = useRef<Array<() => void>>([]);

  useEffect(() => {
    if (activeRole && !selectedSender) {
      setSelectedSender(activeRole);
    }
  }, [activeRole, selectedSender]);

  // Subscribe to messages once unlocked
  useEffect(() => {
    if (!unlocked) return;
    const unsub = subscribeChatMessages((items, mode) => {
      setMessages(items);
      setSyncMode(mode);
    });
    return () => unsub();
  }, [unlocked]);

  // Subscribe to incoming calls once unlocked and role chosen
  useEffect(() => {
    if (!unlocked || !selectedSender) return;
    const unsub = subscribeIncomingCalls(selectedSender, (call) => {
      if (!activeCallId) {
        setIncomingCall(call);
      }
    });
    return () => unsub();
  }, [unlocked, selectedSender, activeCallId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const cleanupCall = () => {
    callUnsubsRef.current.forEach((fn) => fn());
    callUnsubsRef.current = [];
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    setActiveCallId(null);
    setCallMode(null);
    setCallStatusText("");
  };

  useEffect(() => {
    return () => cleanupCall();
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = process.env.NEXT_PUBLIC_CHAT_UNLOCK_CODE || "2806";
    if (pinInput.trim() !== expected) {
      setPinError("Wrong code! Please try again.");
      return;
    }
    if (!selectedSender) {
      setPinError("Please select Niraj or Dikshika below.");
      return;
    }
    setPinError(null);
    onAssignRole(selectedSender);
    setUnlocked(true);
  };

  const handleSendText = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!selectedSender) return;
    const trimmed = textInput.trim();
    if (!trimmed) return;
    setTextInput("");
    setEmojiOpen(false);
    await sendChatMessage(selectedSender, trimmed, "text");
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !selectedSender) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      await sendChatMessage(selectedSender, compressed, "photo");
    } catch {
      setPinError("Could not process that image.");
    }
  };

  const startOutgoingCall = async (mode: "voice" | "video") => {
    if (!selectedSender) return;
    if (!getFirebaseDb()) {
      alert(
        "Voice/Video calling requires Firebase Firestore signaling. Configure NEXT_PUBLIC_FIREBASE_* env vars to enable calls."
      );
      return;
    }

    try {
      cleanupCall();
      setCallMode(mode);
      setCallStatusText("Connecting camera/mic...");
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: mode === "video",
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      const pc = new RTCPeerConnection(RTC_CONFIG);
      pcRef.current = pc;
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      const remoteStream = new MediaStream();
      pc.ontrack = (ev) => {
        ev.streams[0]?.getTracks().forEach((t) => remoteStream.addTrack(t));
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = remoteStream;
        }
      };

      const pendingCandidates: RTCIceCandidateInit[] = [];
      let createdId: string | null = null;

      pc.onicecandidate = (ev) => {
        if (!ev.candidate) return;
        const json = ev.candidate.toJSON();
        if (createdId) {
          addIceCandidateDoc(createdId, "callerCandidates", json);
        } else {
          pendingCandidates.push(json);
        }
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const callee: CoupleRole = selectedSender === "you" ? "her" : "you";
      createdId = await createCallDoc(
        selectedSender,
        callee,
        mode,
        JSON.stringify(offer)
      );

      if (!createdId) {
        cleanupCall();
        return;
      }

      setActiveCallId(createdId);
      setCallStatusText(
        `Ringing ${callee === "you" ? "Niraj" : "Dikshika"}...`
      );

      for (const c of pendingCandidates) {
        await addIceCandidateDoc(createdId, "callerCandidates", c);
      }

      const unsubCall = subscribeCallDoc(createdId, async (call) => {
        if (!call || call.status === "ended") {
          cleanupCall();
          return;
        }
        if (call.status === "answered" && call.answerSdp && !pc.currentRemoteDescription) {
          const answerDesc = JSON.parse(call.answerSdp) as RTCSessionDescriptionInit;
          await pc.setRemoteDescription(new RTCSessionDescription(answerDesc));
          setCallStatusText("Connected ❤️");
        }
      });

      const unsubIce = subscribeIceCandidates(
        createdId,
        "calleeCandidates",
        async (cand) => {
          if (pc.remoteDescription) {
            await pc.addIceCandidate(new RTCIceCandidate(cand));
          }
        }
      );

      callUnsubsRef.current = [unsubCall, unsubIce];
    } catch {
      cleanupCall();
    }
  };

  const acceptIncomingCall = async () => {
    if (!incomingCall) return;
    const { offerSdp } = incomingCall;
    if (!offerSdp) return;
    const call = incomingCall;
    setIncomingCall(null);

    try {
      cleanupCall();
      setCallMode(call.mode);
      setActiveCallId(call.id);
      setCallStatusText("Connecting...");

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: call.mode === "video",
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      const pc = new RTCPeerConnection(RTC_CONFIG);
      pcRef.current = pc;
      stream.getTracks().forEach((t) => pc.addTrack(t, stream));

      const remoteStream = new MediaStream();
      pc.ontrack = (ev) => {
        ev.streams[0]?.getTracks().forEach((t) => remoteStream.addTrack(t));
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = remoteStream;
        }
      };

      pc.onicecandidate = (ev) => {
        if (ev.candidate) {
          addIceCandidateDoc(call.id, "calleeCandidates", ev.candidate.toJSON());
        }
      };

      const offerDesc = JSON.parse(offerSdp) as RTCSessionDescriptionInit;
      await pc.setRemoteDescription(new RTCSessionDescription(offerDesc));

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      await answerCallDoc(call.id, JSON.stringify(answer));
      setCallStatusText("Connected ❤️");

      const unsubIce = subscribeIceCandidates(
        call.id,
        "callerCandidates",
        async (cand) => {
          await pc.addIceCandidate(new RTCIceCandidate(cand));
        }
      );

      const unsubCall = subscribeCallDoc(call.id, (updated) => {
        if (!updated || updated.status === "ended") {
          cleanupCall();
        }
      });

      callUnsubsRef.current = [unsubIce, unsubCall];
    } catch {
      cleanupCall();
    }
  };

  const hangupCall = async () => {
    const id = activeCallId;
    cleanupCall();
    if (id) {
      await endCallDoc(id);
    }
  };

  return (
    <>
      {/* Floating launcher button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle Lovely Chat"
        className="fixed bottom-6 right-6 z-40 w-15 h-15 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-2xl hover:scale-110 active:scale-95 transition flex items-center justify-center"
      >
        <MessageCircleHeart className="w-7 h-7" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-[370px] h-[520px] bg-white rounded-3xl shadow-2xl border border-rose-100 flex flex-col overflow-hidden">
          {!unlocked ? (
            <form
              onSubmit={handleUnlock}
              className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-rose-50 to-white relative"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="absolute top-4 right-4 text-rose-400 hover:text-rose-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-rose-800 mb-1">
                Lovely Private Chat
              </h3>
              <p className="text-xs text-rose-500 mb-5">
                Enter your secret code to unlock
              </p>

              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter secret code"
                className="w-full px-4 py-2.5 border border-rose-200 rounded-xl mb-4 text-center focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <div className="flex gap-3 w-full mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedSender("you")}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold border transition ${
                    selectedSender === "you"
                      ? "bg-pink-500 text-white border-pink-500"
                      : "bg-white text-rose-700 border-rose-200"
                  }`}
                >
                  Niraj
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSender("her")}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold border transition ${
                    selectedSender === "her"
                      ? "bg-sky-500 text-white border-sky-500"
                      : "bg-white text-sky-700 border-sky-200"
                  }`}
                >
                  Dikshika
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow transition"
              >
                Unlock Chat
              </button>

              {pinError && (
                <p className="text-red-500 text-xs mt-3">{pinError}</p>
              )}
            </form>
          ) : (
            <>
              {/* Header */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm">
                    Lovely Chat ({selectedSender === "you" ? "Niraj" : "Dikshika"})
                  </div>
                  <div className="text-[11px] text-emerald-100">
                    {syncMode === "supabase"
                      ? "Live Cloud Sync (Supabase)"
                      : syncMode === "firebase"
                      ? "Live Cloud Sync (Firestore)"
                      : "Local Mode"}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startOutgoingCall("voice")}
                    title="Voice call"
                    className="p-2 rounded-full hover:bg-white/20 transition"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => startOutgoingCall("video")}
                    title="Video call"
                    className="p-2 rounded-full hover:bg-white/20 transition"
                  >
                    <Video className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                    className="p-1.5 rounded-full hover:bg-white/20 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Incoming Call Banner */}
              {incomingCall && !activeCallId && (
                <div className="bg-amber-50 border-b border-amber-200 px-3 py-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-900">
                    Incoming {incomingCall.mode} call from{" "}
                    {incomingCall.caller === "you" ? "Niraj" : "Dikshika"}!
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={acceptIncomingCall}
                      className="px-2.5 py-1 bg-emerald-600 text-white rounded-full font-semibold"
                    >
                      Answer
                    </button>
                    <button
                      onClick={async () => {
                        const id = incomingCall.id;
                        setIncomingCall(null);
                        await endCallDoc(id);
                      }}
                      className="px-2.5 py-1 bg-rose-600 text-white rounded-full font-semibold"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              )}

              {/* Active WebRTC Call Area */}
              {callMode && (
                <div className="bg-slate-900 text-white p-3 relative">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span>{callStatusText || "In Call"}</span>
                    <button
                      onClick={hangupCall}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600 hover:bg-rose-700 font-semibold"
                    >
                      <PhoneOff className="w-3.5 h-3.5" /> Hang Up
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <video
                      ref={localVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className={`w-full h-24 object-cover rounded-lg bg-slate-800 ${
                        callMode === "voice" ? "hidden" : ""
                      }`}
                    />
                    <video
                      ref={remoteVideoRef}
                      autoPlay
                      playsInline
                      className={`w-full h-24 object-cover rounded-lg bg-slate-800 ${
                        callMode === "voice" ? "hidden" : ""
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* Message Feed */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-gradient-to-b from-purple-50/60 to-pink-50/70">
                {messages.length === 0 && (
                  <p className="text-center text-xs text-rose-400 mt-10">
                    Say hello to start your private conversation 💕
                  </p>
                )}

                {messages.map((msg) => {
                  const isMine = msg.sender === selectedSender;
                  return (
                    <div
                      key={msg.id}
                      className={`group flex items-start gap-1.5 max-w-[82%] ${
                        isMine ? "ml-auto flex-row-reverse" : "mr-auto"
                      }`}
                    >
                      <div
                        className={`px-3.5 py-2 rounded-2xl text-sm shadow-sm break-words ${
                          isMine
                            ? "bg-pink-500 text-white rounded-br-none"
                            : "bg-white text-slate-800 border border-rose-100 rounded-bl-none"
                        }`}
                      >
                        {msg.type === "text" ? (
                          <span>{msg.content}</span>
                        ) : (
                          <img
                            src={msg.content}
                            alt="Shared memory"
                            className="max-w-[190px] rounded-lg"
                          />
                        )}
                      </div>
                      <button
                        onClick={() => deleteChatMessage(msg.id)}
                        aria-label="Delete message"
                        className="opacity-0 group-hover:opacity-100 text-rose-400 hover:text-rose-600 p-1 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Emoji Bar */}
              {emojiOpen && (
                <div className="px-3 py-2 bg-white border-t border-rose-100 flex flex-wrap gap-1.5 justify-center">
                  {QUICK_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setTextInput((prev) => prev + emoji)}
                      className="text-lg hover:scale-125 transition p-1"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              {/* Composer */}
              <form
                onSubmit={handleSendText}
                className="p-2.5 bg-white border-t border-rose-100 flex items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => setEmojiOpen((prev) => !prev)}
                  aria-label="Toggle emoji picker"
                  className="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition"
                >
                  <Smile className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Attach photo"
                  className="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImagePick}
                  className="hidden"
                />
                <input
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Type a love note..."
                  className="flex-1 bg-rose-50/70 border border-rose-100 rounded-full px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
