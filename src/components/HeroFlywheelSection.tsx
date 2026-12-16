import { Copy, Moon, Sun } from 'lucide-react';
import type { GrowthPillar } from '../data/blueprintData';

interface HeroFlywheelSectionProps {
  pillars: GrowthPillar[];
  isDark: boolean;
  onToggleTheme: () => void;
  onCopyStandup: () => void;
}

export function HeroFlywheelSection({
  pillars,
  isDark,
  onToggleTheme,
  onCopyStandup,
}: HeroFlywheelSectionProps) {
  return (
    <section id="flywheel" className="space-y-10 pt-2 scroll-mt-20">
      {/* Workspace Toolbar (Theme & Standup Export) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b tim-divider">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono tim-muted min-w-0">
          <span className="font-semibold text-[var(--text-primary)]">
            Think · Innovate · Make Impact
          </span>
          <span aria-hidden="true">/</span>
          <span>Jarif · Manzar Bhai · Fahim Bhai</span>
          <span aria-hidden="true">/</span>
          <span>45-Day Marketing Plan</span>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onCopyStandup}
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold tim-surface hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[40px] whitespace-nowrap shrink-0"
          >
            <Copy className="h-3.5 w-3.5 tim-accent-text" aria-hidden="true" />
            <span>Copy Standup Summary</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold tim-surface hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[40px] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 tim-accent-text" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 tim-accent-text" aria-hidden="true" />
            )}
            <span>{isDark ? 'Dark: Crimson' : 'Light: Neon Rose'}</span>
          </button>
        </div>
      </div>

      {/* Hero Proposition */}
      <div className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-balance">
          Our 45-Day Plan to Land{' '}
          <span className="tim-accent-text">2–4 Paying Clients</span> &amp; Scale
          Globally
        </h1>
        <p className="text-base sm:text-lg tim-muted leading-relaxed">
          One unified agency hub (
          <span className="font-mono font-semibold text-[var(--text-primary)]">
            theitmechanics.com
          </span>
          ), four focused growth lanes, and a shared playbook for{' '}
          <strong className="text-[var(--text-primary)]">Jarif</strong>,{' '}
          <strong className="text-[var(--text-primary)]">Manzar Bhai</strong>,
          and <strong className="text-[var(--text-primary)]">Fahim Bhai</strong>{' '}
          to turn daily outreach into closed retainers.
        </p>
      </div>

      {/* 4-Engine Flywheel Grid */}
      <div className="rounded-2xl p-6 sm:p-8 tim-surface space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b tim-divider">
          <div>
            <p className="font-mono text-xs font-semibold tim-accent-text">
              01. The Growth Engines
            </p>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">
              How Our Four Agency Lanes Feed Each Other
            </h2>
          </div>
          <p className="font-mono text-xs tim-muted">
            All traffic routes to theitmechanics.com
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between pt-2 pb-1 border-t md:border-t-0 md:border-r last:border-r-0 md:pr-5 last:pr-0 tim-divider"
            >
              <div className="space-y-2.5">
                <div className="space-y-0.5 font-mono text-xs">
                  <div className="font-semibold tim-accent-text whitespace-nowrap">
                    {pillar.label}
                  </div>
                  <div className="tim-muted">{pillar.roleTag}</div>
                </div>

                <h3 className="text-lg font-extrabold tracking-tight">
                  {pillar.title}
                </h3>

                <p className="font-mono text-xs tim-muted">{pillar.domain}</p>

                <p className="text-sm tim-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t tim-divider flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="tim-muted whitespace-nowrap">Target</span>
                <span className="tim-accent-text font-mono whitespace-nowrap">
                  {pillar.targetOutcome}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 4-Column Full-Width KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t tim-divider">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono tim-accent-text">
              45 Days
            </div>
            <div className="text-xs font-medium tim-muted mt-1">
              Focused Sprint Window
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono">
              200+
            </div>
            <div className="text-xs font-medium tim-muted mt-1">
              Cyprus Agencies &amp; Brands Contacted
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono tim-accent-text">
              $1,000/mo
            </div>
            <div className="text-xs font-medium tim-muted mt-1">
              ScholarBridge (1,000 Users · 10% Paid @ $10)
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono tim-accent-text">
              2–4 Deals
            </div>
            <div className="text-xs font-medium tim-muted mt-1">
              Agency Clients + Starter Sprints
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
