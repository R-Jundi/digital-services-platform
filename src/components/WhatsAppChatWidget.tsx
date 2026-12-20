"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCheck,
  ExternalLink,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/types";

interface ChatMessage {
  id: string;
  sender: "agent" | "user";
  text: string;
  time: string;
  whatsappLink?: string;
}

interface WhatsAppChatWidgetProps {
  locale: Locale;
  brandName: string;
  whatsappNumber: string;
  whatsappBaseUrl: string;
  welcomeMessage: string;
  buttonLabel: string;
}

export function openWhatsAppChatBox(prefill?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-whatsapp-chat", { detail: { prefill } })
    );
  }
}

export function WhatsAppTriggerButton({
  className,
  children,
  prefill,
}: {
  className?: string;
  children: React.ReactNode;
  prefill?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openWhatsAppChatBox(prefill)}
      className={className}
    >
      {children}
    </button>
  );
}

function nowTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function WhatsAppChatWidget({
  locale,
  brandName,
  whatsappNumber,
  whatsappBaseUrl,
  welcomeMessage,
  buttonLabel,
}: WhatsAppChatWidgetProps) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      sender: "agent",
      text:
        welcomeMessage ||
        (isAr
          ? `مرحباً بك في ${brandName}! كيف يمكننا مساعدتك اليوم في بناء موقعك أو تطبيقك أو حجز نطاقك؟`
          : `Welcome to ${brandName}! How can we help you today with a website, mobile app, or domain?`),
      time: nowTime(),
    },
  ]);
  const [unread, setUnread] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ prefill?: string }>;
      setOpen(true);
      setUnread(0);
      if (custom.detail?.prefill) {
        setInput(custom.detail.prefill);
      }
    };
    window.addEventListener("open-whatsapp-chat", handler);
    return () => window.removeEventListener("open-whatsapp-chat", handler);
  }, []);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const quickReplies = isAr
    ? [
        "أرغب ببناء موقع إلكتروني",
        "أرغب بتطبيق جوال (iOS & Android)",
        "أريد شراء وحجز نطاق",
        "استفسار عن طرق الدفع (CliQ / Visa / eFAWATEERcom)",
      ]
    : [
        "I want to build a website",
        "Mobile app quote (iOS & Android)",
        "I want to buy a domain",
        "Question about payments (PayPal / Visa / CliQ)",
      ];

  async function sendMessage(textRaw: string) {
    const text = textRaw.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
      time: nowTime(),
    };

    const waUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
      visitorName ? `[${visitorName}] ${text}` : text
    )}`;

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Log chat inquiry silently to Admin inbox so team never misses a lead
    try {
      await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: visitorName.trim() || (isAr ? "زائر واتساب" : "WhatsApp Visitor"),
          email: "whatsapp-chat@visitor.local",
          phone: visitorPhone.trim() || "Via Website WhatsApp Box",
          service_interest: "WhatsApp Chat Widget",
          budget_range: "Chat Inquiry",
          message: text,
          locale,
        }),
      });
    } catch {
      // Non-blocking
    }

    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: "agent",
        text: isAr
          ? `تم استلام رسالتك! فريقنا جاهز للرد عليك فوراً على واتساب (${whatsappNumber}). اضغط الزر أدناه لمتابعة المحادثة مباشرة على تطبيق واتساب بنفس رسالتك.`
          : `Message received! Our team is ready to reply right away on WhatsApp (${whatsappNumber}). Click below to continue this chat directly in WhatsApp with your message pre-filled.`,
        time: nowTime(),
        whatsappLink: waUrl,
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 350);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div
      className={`fixed bottom-5 ${
        isAr ? "left-5" : "right-5"
      } z-50 flex flex-col ${isAr ? "items-start" : "items-end"} gap-3`}
    >
      {/* In-Website WhatsApp Chat Box */}
      {open && (
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* WhatsApp Header */}
          <div className="flex items-center justify-between bg-[#075E54] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <MessageCircle className="h-5 w-5 text-white" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#075E54] bg-emerald-400" />
              </div>
              <div>
                <div className="text-sm font-extrabold leading-tight">
                  {brandName} — WhatsApp
                </div>
                <div className="mt-0.5 text-[11px] text-emerald-100">
                  {isAr ? "متصل الآن • رد فوري" : "Online • Replies instantly"}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp Chat"
              className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Optional Name/Phone Mini Bar */}
          <div className="grid grid-cols-2 gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
            <input
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder={isAr ? "اسمك (اختياري)" : "Your name (optional)"}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-800 outline-none focus:border-emerald-500"
            />
            <input
              type="tel"
              dir="ltr"
              value={visitorPhone}
              onChange={(e) => setVisitorPhone(e.target.value)}
              placeholder={isAr ? "رقمك (اختياري)" : "Phone (optional)"}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-800 outline-none focus:border-emerald-500"
            />
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-[#ECE5DD] p-3.5"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                    m.sender === "user"
                      ? "rounded-ee-xs bg-[#DCF8C6] text-slate-900"
                      : "rounded-es-xs bg-white text-slate-800"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.whatsappLink && (
                    <a
                      href={m.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-extrabold text-white transition hover:bg-[#1ebe5d]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>
                        {isAr ? "افتح في تطبيق واتساب" : "Continue in WhatsApp App"}
                      </span>
                    </a>
                  )}
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500">
                    <span>{m.time}</span>
                    {m.sender === "user" && (
                      <CheckCheck className="h-3 w-3 text-sky-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Reply Chips */}
            {messages.length <= 2 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-emerald-600/30 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#075E54] shadow-2xs transition hover:bg-emerald-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isAr ? "اكتب رسالتك هنا..." : "Type your message here..."
              }
              className="flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1ebe5d]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setUnread(0);
        }}
        aria-label={buttonLabel}
        className="relative flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105 hover:bg-[#1ebe5d]"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
        <span className="hidden sm:inline">{buttonLabel}</span>
        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-black text-white">
            {unread}
          </span>
        )}
      </button>
    </div>
  );
}
