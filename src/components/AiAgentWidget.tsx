"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  CheckCircle2,
  Loader2,
  Send,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/types";

interface SuggestedLink {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  sender: "agent" | "user";
  text: string;
  time: string;
  suggestedLinks?: SuggestedLink[];
}

interface AiAgentWidgetProps {
  locale: Locale;
  agentName: string;
  welcomeMessage: string;
  buttonLabel: string;
}

export function openAiAgentChat(prefill?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-ai-agent-chat", { detail: { prefill } })
    );
  }
}

export function AiAgentTriggerButton({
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
      onClick={() => openAiAgentChat(prefill)}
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

export function AiAgentWidget({
  locale,
  agentName,
  welcomeMessage,
  buttonLabel,
}: AiAgentWidgetProps) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(1);

  const [showProspectForm, setShowProspectForm] = useState(false);
  const [prospectSaved, setProspectSaved] = useState(false);
  const [prospectSaving, setProspectSaving] = useState(false);
  const [prospect, setProspect] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service_interest: "Website Development",
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      sender: "agent",
      text: welcomeMessage,
      time: nowTime(),
    },
  ]);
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
    window.addEventListener("open-ai-agent-chat", handler);
    return () => window.removeEventListener("open-ai-agent-chat", handler);
  }, []);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, showProspectForm, loading]);

  const quickQuestions = isAr
    ? [
        "ما هي أسعار تصميم المواقع؟",
        "هل تطورون تطبيقات iOS و Android؟",
        "كيف أحجز نطاق .com أو .jo؟",
        "ما هي طرق الدفع المتاحة؟",
      ]
    : [
        "What are your website prices?",
        "Do you build iOS & Android apps?",
        "How can I buy a .com or .jo domain?",
        "What payment methods do you accept?",
      ];

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
      time: nowTime(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/public/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          locale,
          history: nextHistory.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: "agent",
          text:
            data.reply ||
            (isAr
              ? "عذراً، يرجى ترك بياناتك أدناه ليتواصل معك فريقنا."
              : "Please leave your contact details below so our team can follow up."),
          time: nowTime(),
          suggestedLinks: data.suggestedLinks || [],
        },
      ]);
      if (data.shouldCollectProspect && !prospectSaved) {
        setShowProspectForm(true);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: "agent",
          text: isAr
            ? "تعذر الاتصال حالياً. اترك بياناتك أدناه وسنتواصل معك فوراً."
            : "Connection issue. Please leave your details below and our team will reach out.",
          time: nowTime(),
        },
      ]);
      if (!prospectSaved) setShowProspectForm(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveProspect(e: React.FormEvent) {
    e.preventDefault();
    if (!prospect.name.trim() || !prospect.email.trim()) return;
    setProspectSaving(true);
    try {
      const res = await fetch("/api/public/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
          prospect: {
            ...prospect,
            notes: "",
          },
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setProspectSaved(true);
        setShowProspectForm(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `p-${Date.now()}`,
            sender: "agent",
            text: data.reply,
            time: nowTime(),
          },
        ]);
      }
    } finally {
      setProspectSaving(false);
    }
  }

  return (
    <div
      className={`fixed bottom-5 ${
        isAr ? "left-5" : "right-5"
      } z-50 flex flex-col ${isAr ? "items-start" : "items-end"} gap-3`}
    >
      {open && (
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* AI Header */}
          <div
            className="flex items-center justify-between px-4 py-3.5 text-white"
            style={{
              background:
                "linear-gradient(135deg, var(--hero-from, #0f172a), var(--brand-primary, #4f46e5))",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <Bot className="h-5 w-5 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-emerald-400" />
              </div>
              <div>
                <div className="text-sm font-extrabold leading-tight">
                  {agentName}
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] text-white/80">
                  <Sparkles className="h-3 w-3" />
                  <span>
                    {isAr ? "مساعد ذكي • متاح 24/7" : "AI Agent • Instant Answers 24/7"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {!prospectSaved && (
                <button
                  type="button"
                  onClick={() => setShowProspectForm((v) => !v)}
                  title={isAr ? "اترك بياناتك للمتابعة" : "Leave contact info for follow-up"}
                  className="rounded-lg bg-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/25"
                >
                  <UserPlus className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3.5"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs whitespace-pre-line ${
                    m.sender === "user"
                      ? "rounded-ee-xs text-white"
                      : "rounded-es-xs border border-slate-200 bg-white text-slate-800"
                  }`}
                  style={
                    m.sender === "user"
                      ? { backgroundColor: "var(--brand-primary, #4f46e5)" }
                      : undefined
                  }
                >
                  <p>{m.text}</p>
                  {m.suggestedLinks && m.suggestedLinks.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.suggestedLinks.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          onClick={() => setOpen(false)}
                          className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100"
                        >
                          {lnk.label}
                        </Link>
                      ))}
                    </div>
                  )}
                  <div
                    className={`mt-1 text-end text-[10px] ${
                      m.sender === "user" ? "text-white/75" : "text-slate-400"
                    }`}
                  >
                    {m.time}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>{isAr ? "جاري التفكير..." : "Thinking..."}</span>
                </div>
              </div>
            )}

            {/* Quick Starter Questions */}
            {messages.length <= 2 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-2xs transition hover:border-indigo-300 hover:text-indigo-700"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Inline Prospect Contact Capture Card */}
            {showProspectForm && !prospectSaved && (
              <form
                onSubmit={handleSaveProspect}
                className="space-y-2 rounded-2xl border border-indigo-200 bg-white p-3.5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-900">
                    {isAr
                      ? "اترك بياناتك للمتابعة والرد عليك"
                      : "Leave your details for team follow-up"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowProspectForm(false)}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={prospect.name}
                  onChange={(e) =>
                    setProspect({ ...prospect, name: e.target.value })
                  }
                  placeholder={isAr ? "الاسم الكامل *" : "Full Name *"}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={prospect.email}
                    onChange={(e) =>
                      setProspect({ ...prospect, email: e.target.value })
                    }
                    placeholder={isAr ? "البريد الإلكتروني *" : "Email *"}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                  />
                  <input
                    type="tel"
                    dir="ltr"
                    value={prospect.phone}
                    onChange={(e) =>
                      setProspect({ ...prospect, phone: e.target.value })
                    }
                    placeholder={isAr ? "رقم الهاتف" : "Phone"}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={prospect.company}
                    onChange={(e) =>
                      setProspect({ ...prospect, company: e.target.value })
                    }
                    placeholder={isAr ? "الشركة (اختياري)" : "Company (optional)"}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                  />
                  <select
                    value={prospect.service_interest}
                    onChange={(e) =>
                      setProspect({
                        ...prospect,
                        service_interest: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    <option value="Website Development">
                      {isAr ? "موقع إلكتروني" : "Website"}
                    </option>
                    <option value="E-Commerce Store">
                      {isAr ? "متجر إلكتروني" : "E-Commerce"}
                    </option>
                    <option value="Mobile App">
                      {isAr ? "تطبيق جوال" : "Mobile App"}
                    </option>
                    <option value="Domain Registration">
                      {isAr ? "حجز نطاق" : "Domain"}
                    </option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={prospectSaving}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-white transition"
                  style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
                >
                  {prospectSaving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {isAr ? "حفظ البيانات للمتابعة" : "Save Contact for Follow-Up"}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isAr
                  ? "اسأل المساعد الذكي أي سؤال..."
                  : "Ask our AI Assistant anything..."
              }
              className="flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition disabled:opacity-50"
              style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating AI Assistant Toggle Button */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setUnread(0);
        }}
        aria-label={buttonLabel}
        style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
        className="relative flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
      >
        {open ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
        <span className="hidden sm:inline">{buttonLabel}</span>
        {!open && unread > 0 && (
          <span
            className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black text-white"
            style={{ backgroundColor: "var(--brand-accent, #10b981)" }}
          >
            AI
          </span>
        )}
      </button>
    </div>
  );
}
