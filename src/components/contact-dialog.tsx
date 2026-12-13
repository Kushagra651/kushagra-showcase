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
  const [name, setName] = useState("");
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
      name ? `Message from ${name}` : "Message from your portfolio",
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = href;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Send a message"
      onClick={onClose}
    >
      <div
        className="kb-rise relative w-full max-w-[520px] rounded-3xl border border-hairline bg-card p-6 text-foreground shadow-tile-hover sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 grid size-9 place-items-center rounded-full border border-hairline text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <X className="size-4" strokeWidth={1.5} />
        </button>

        <p className="label-xs text-primary">Direct line</p>
        <h2 className="mt-3 text-[26px] leading-tight font-bold tracking-[-0.02em]">
          Write a message
        </h2>
        <p className="mt-2 text-sm text-body-text">
          I reply to every genuine message, usually within a day.
        </p>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-6 w-full rounded-xl border border-hairline bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />

        <textarea
          autoFocus
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          placeholder="Hi Kushagra, we'd love to collaborate / we're hiring for an AI/ML role…"
          className="mt-3 w-full resize-none rounded-xl border border-hairline bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />

        <button
          type="button"
          onClick={send}
          disabled={!message.trim()}
          className="btn-primary mt-5 h-[52px] w-full disabled:opacity-40"
        >
          Send Message →
        </button>
        <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground">{email}</p>
      </div>
    </div>
  );
}
