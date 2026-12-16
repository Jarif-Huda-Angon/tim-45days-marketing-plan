interface HeaderBarProps {
  onJumpToAddLead: () => void;
}

export function HeaderBar({ onJumpToAddLead }: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b tim-divider backdrop-blur-md bg-[#FFF5F7]/90 dark:bg-[#070709]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#flywheel"
          className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
        >
          <img
            src="/assets/aistudio/unnamed_1e4275f0.webp"
            alt="TIM emblem"
            className="h-8 w-8 rounded-lg object-cover bg-black border border-white/15 shrink-0"
          />
          <span>TIM</span>
        </a>

        <nav
          aria-label="Blueprint sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium tim-muted"
        >
          <a
            href="#flywheel"
            className="whitespace-nowrap shrink-0 hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
          >
            Flywheel
          </a>
          <a
            href="#launch-kit"
            className="whitespace-nowrap shrink-0 hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
          >
            Launch Kit
          </a>
          <a
            href="#roles"
            className="whitespace-nowrap shrink-0 hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
          >
            Team Roles
          </a>
          <a
            href="#roadmap"
            className="whitespace-nowrap shrink-0 hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
          >
            Roadmap
          </a>
          <a
            href="#pipeline"
            className="whitespace-nowrap shrink-0 hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors"
          >
            Pipeline
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onJumpToAddLead}
            className="tim-accent-bg rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            Log New Lead
          </button>
        </div>
      </div>
    </header>
  );
}
