import { Copy, RotateCcw } from 'lucide-react';
import type {
  NightlyQuotaItem,
  PhaseKey,
  SprintPhase,
  TeamRole,
} from '../data/blueprintData';
import type { TeamProgressSummary } from '../utils/blueprintLogic';

interface ExecutionSectionProps {
  roles: TeamRole[];
  nightlyQuotas: NightlyQuotaItem[];
  onCopyNightlyReport: () => void;
  checkedQuotaIds: string[];
  teamProgress: TeamProgressSummary;
  onToggleQuota: (id: string) => void;
  onResetQuotas: () => void;
  phases: SprintPhase[];
  selectedPhase: 'all' | PhaseKey;
  onSelectPhase: (phase: 'all' | PhaseKey) => void;
}

export function ExecutionSection({
  roles,
  nightlyQuotas,
  onCopyNightlyReport,
  checkedQuotaIds,
  teamProgress,
  onToggleQuota,
  onResetQuotas,
  phases,
  selectedPhase,
  onSelectPhase,
}: ExecutionSectionProps) {
  const checkedSet = new Set(checkedQuotaIds);

  return (
    <div className="space-y-16">
      {/* Team Roles & Persistent Daily Quotas */}
      <section id="roles" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tim-accent-text">
              03. Clear Ownership
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Who Does What Every Day
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-bold">
              Team Quotas:{' '}
              <span className="tim-accent-text">
                {teamProgress.completedCount} / {teamProgress.totalCount} Done
              </span>{' '}
              <span className="tim-muted">({teamProgress.completionPct}%)</span>
            </span>
            <button
              type="button"
              onClick={onResetQuotas}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold tim-surface hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[40px]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Day</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {roles.map((role) => {
            const roleStats = teamProgress.byRole[role.id] ?? {
              completed: 0,
              total: role.quotas.length,
            };
            return (
              <article
                key={role.id}
                className="rounded-2xl p-6 tim-surface flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold tim-accent-text">
                      {role.title}
                    </span>
                    <span className="tim-muted">{role.timeBudget}</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2 mt-2">
                    <h3 className="text-xl font-extrabold">{role.name}</h3>
                    <span className="font-mono text-xs font-semibold tim-muted">
                      {roleStats.completed}/{roleStats.total}
                    </span>
                  </div>

                  <p className="text-xs tim-muted mt-1 leading-relaxed">
                    {role.summary}
                  </p>

                  <div className="mt-5 divide-y tim-divider">
                    {role.quotas.map((q) => {
                      const isChecked = checkedSet.has(q.id);
                      return (
                        <label
                          key={q.id}
                          className="flex items-start gap-3 py-3 cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => onToggleQuota(q.id)}
                            className="mt-1 h-4 w-4 accent-rose-600 rounded shrink-0 cursor-pointer"
                          />
                          <span className="space-y-0.5">
                            <span
                              className={`block text-sm leading-snug ${
                                isChecked ? 'line-through tim-muted' : ''
                              }`}
                            >
                              {q.text}
                            </span>
                            <span className="block font-mono text-[11px] tim-muted">
                              {q.cadence}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t tim-divider text-xs font-mono tim-muted">
                  {role.kpiNote}
                </div>
              </article>
            );
          })}
        </div>
        {/* Non-Negotiable Nightly WhatsApp / Notion Report */}
        <div className="rounded-2xl p-6 sm:p-8 tim-surface space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b tim-divider">
            <div>
              <p className="font-mono text-xs font-semibold tim-accent-text">
                Non-Negotiable Daily Quotas · WhatsApp / Notion Check-In
              </p>
              <h3 className="text-xl font-extrabold mt-1">
                4 Numbers Reported Every Night
              </h3>
              <p className="text-xs tim-muted mt-1">
                Manzar Bhai &amp; Fahim Bhai post these 4 verified daily totals
                every night to keep Day 1–45 execution on pace.
              </p>
            </div>
            <button
              type="button"
              onClick={onCopyNightlyReport}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tim-surface-alt hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Copy className="h-3.5 w-3.5 tim-accent-text" aria-hidden="true" />
              <span>Copy Nightly Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {nightlyQuotas.map((item) => (
              <div
                key={item.id}
                className="rounded-xl p-4 tim-surface-alt flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold tim-accent-text">
                      #{item.number}
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {item.targetMetric}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold">{item.title}</h4>
                  <p className="text-xs tim-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="pt-2.5 border-t tim-divider font-mono text-[11px] tim-muted">
                  {item.owner}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 45-Day Sprint Roadmap */}
      <section id="roadmap" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tim-accent-text">
              04. Week-by-Week Execution
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              The 45-Day Sprint Roadmap
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter sprint phases"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-xl tim-surface shrink-0"
          >
            {(
              [
                { id: 'all', label: 'All 45 Days' },
                { id: 'p1', label: 'Days 1–15: Ignition' },
                { id: 'p2', label: 'Days 16–30: Momentum' },
                { id: 'p3', label: 'Days 31–45: Closing' },
              ] as const
            ).map((tab) => {
              const active = selectedPhase === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectPhase(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[38px] ${
                    active
                      ? 'tim-accent-bg'
                      : 'tim-muted hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            phases.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          }`}
        >
          {phases.map((phase) => (
            <article
              key={phase.key}
              className="rounded-2xl p-6 tim-surface space-y-5"
            >
              <div className="flex items-start justify-between gap-3 pb-4 border-b tim-divider">
                <div>
                  <p className="font-mono text-xs font-semibold tim-accent-text">
                    {phase.dayRange}
                  </p>
                  <h3 className="text-xl font-extrabold mt-1">{phase.title}</h3>
                  <p className="text-xs tim-muted mt-1.5 leading-relaxed">
                    {phase.goal}
                  </p>
                </div>
                <span className="font-mono text-lg font-extrabold tim-accent-text shrink-0">
                  {phase.index}
                </span>
              </div>

              <div className="divide-y tim-divider">
                {phase.lanes.map((lane) => (
                  <div key={lane.lane} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                      {lane.lane}
                    </div>
                    <p className="text-sm tim-muted mt-1.5 leading-relaxed">
                      {lane.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
