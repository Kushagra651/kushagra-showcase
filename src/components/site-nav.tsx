import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="kb-fade relative z-50 border-b border-hairline bg-background">
      <div className="shell flex h-[72px] items-center justify-between">
        <a href="#top" className="text-[22px] font-bold tracking-tight text-foreground">
          KB
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="link-underline text-sm font-medium text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="md:hidden"
        >
          <Menu className="size-6" strokeWidth={1.5} />
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] h-screen w-screen bg-ink md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="shell flex h-[72px] items-center justify-end">
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="size-7 text-ink-foreground" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="shell mt-16 flex flex-col gap-8">
            {LINKS.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="kb-rise text-[48px] leading-none font-bold tracking-[-0.03em] text-ink-foreground"
                style={{ animationDelay: `${i * 60}ms`, animationDuration: "450ms" }}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
