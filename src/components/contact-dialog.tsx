import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function ContactDialog({
  open,
  onClose,
  email,
}: {
  open: boolean;
  onClose: () => void;
  email: string;
}) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const send = () => {
    const href = `mailto:${email}?subject=${encodeURIComponent(
      "Message from your portfolio",
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = href;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/70 p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Send a message"
      onClick={onClose}
    >
      <div
        className="kb-rise relative w-full max-w-[520px] border border-hairline bg-background p-8 text-foreground shadow-tile-hover"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>

        <h2 className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
          Write a message
        </h2>

        <textarea
          autoFocus
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={7}
          placeholder="Hi Kushagra, ..."
          className="mt-6 w-full resize-none border border-hairline bg-card p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />

        <button
          type="button"
          onClick={send}
          disabled={!message.trim()}
          className="mt-6 inline-flex h-[52px] w-full items-center justify-center bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-40"
        >
          Send Message →
        </button>
      </div>
    </div>
  );
}
