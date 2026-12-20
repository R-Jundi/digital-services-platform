import { MessageCircle } from "lucide-react";

interface WhatsAppFloatProps {
  url: string;
  label: string;
  isRtl: boolean;
}

export function WhatsAppFloat({ url, label, isRtl }: WhatsAppFloatProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`fixed bottom-5 ${
        isRtl ? "left-5" : "right-5"
      } z-50 flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105 hover:bg-emerald-600`}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
