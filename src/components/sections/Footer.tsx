import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-ink-primary/10 bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-ink-muted sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-ink-secondary">{PROFILE.name}</span>. All rights
          reserved.
        </p>
        <div className="flex items-center gap-5 font-mono text-[11px]">
          <span>Asansol, India</span>
          <a href="#hero" className="text-ink-secondary transition-colors hover:text-sage">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
