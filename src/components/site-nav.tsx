import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["work", "writing", "about"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-5">
        <div className="shell">
          <div
            className={`relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 overflow-hidden rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
              scrolled
                ? "border-hairline bg-background/70 shadow-tile-hover backdrop-blur-xl"
                : "border-transparent bg-transparent"
            }`}
          >
            <a
              href="#top"
              className="group flex min-w-0 items-center gap-2.5 text-[15px] font-bold tracking-tight text-foreground"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-mono text-[12px] font-bold text-primary-foreground transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
                KB
              </span>
              <span className="truncate">Kushagra Bhargava</span>
            </a>

            <div className="flex items-center gap-6">
              <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    aria-current={active === l.href ? "true" : undefined}
                    className={`link-underline text-sm font-medium transition-colors duration-200 hover:text-foreground ${
                      active === l.href ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <a
                href="#contact"
                className="hidden h-10 items-center rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover md:inline-flex"
              >
                Let&apos;s talk
              </a>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-hairline text-foreground md:hidden"
              >
                <Menu className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            <span
              aria-hidden
              className="progress-rail"
              style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
            />
          </div>
        </div>
      </header>


      {open && (
        <div
          className="fixed inset-0 z-[100] h-screen w-screen bg-ink md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="shell flex h-[72px] items-center justify-end pt-3">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-full border border-ink-border"
            >
              <X className="size-5 text-ink-foreground" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="shell mt-12 flex flex-col gap-7">
            {[...LINKS, { label: "Contact", href: "#contact" }].map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="kb-rise text-[42px] leading-none font-bold tracking-[-0.03em] text-ink-foreground"
                style={{ animationDelay: `${i * 60}ms`, animationDuration: "450ms" }}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
