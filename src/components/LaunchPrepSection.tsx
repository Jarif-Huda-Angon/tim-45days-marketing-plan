import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CaseStudyProof, QuotaItem } from '../data/blueprintData';
import { buildUtmUrl } from '../utils/blueprintLogic';

interface LaunchPrepSectionProps {
  siteTasks: QuotaItem[];
  checkedSiteIds: string[];
  onToggleSiteTask: (id: string) => void;
  caseProofs: CaseStudyProof[];
  onCopy: (text: string, message: string) => void;
}

const TARGET_DOMAINS = [
  { label: 'TIM Main Hub (theitmechanics.com)', value: 'https://theitmechanics.com' },
  {
    label: 'TIM Real Estate (realestate.theitmechanics.com)',
    value: 'https://realestate.theitmechanics.com',
  },
  { label: 'AIM Engine (aim.theitmechanics.com)', value: 'https://aim.theitmechanics.com' },
  {
    label: 'ScholarBridge (scholarbridge.jaarif.com)',
    value: 'https://scholarbridge.jaarif.com',
  },
];

const UTM_SOURCES = [
  { label: 'Instagram DM (ig_dm)', value: 'ig_dm' },
  { label: 'WhatsApp Outreach (whatsapp)', value: 'whatsapp' },
  { label: 'LinkedIn DM (linkedin_dm)', value: 'linkedin_dm' },
  { label: 'AIM Preview Link (aim_preview)', value: 'aim_preview' },
];

export function LaunchPrepSection({
  siteTasks,
  checkedSiteIds,
  onToggleSiteTask,
  caseProofs,
  onCopy,
}: LaunchPrepSectionProps) {
  const [targetUrl, setTargetUrl] = useState(TARGET_DOMAINS[1].value);
  const [utmSource, setUtmSource] = useState(UTM_SOURCES[0].value);
  const [utmMedium, setUtmMedium] = useState('trojan_reel');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const checkedSet = new Set(checkedSiteIds);
  const doneCount = siteTasks.filter((t) => checkedSet.has(t.id)).length;

  const trackedUrl = useMemo(
    () =>
      buildUtmUrl({
        baseUrl: targetUrl,
        source: utmSource,
        medium: utmMedium,
        campaign: '45day_sprint',
      }),
    [targetUrl, utmSource, utmMedium],
  );

  function handleCopy(id: string, text: string, msg: string) {
    onCopy(text, msg);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  }

  return (
    <section id="launch-kit" className="space-y-10 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold tim-accent-text">
            02. Pre-Launch Setup &amp; Proof Assets
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Website Conversion Plumbing &amp; Live Case Proof
          </h2>
        </div>
        <p className="text-xs font-mono tim-muted">
          Day 0–3 checklist, UTM builder &amp; 6 portfolio proofs
        </p>
      </div>

      {/* Day 0–3 Website Launch Checklist & UTM Builder */}
      <div
        id="site-readiness"
        className="rounded-2xl p-6 sm:p-8 tim-surface-accent space-y-8 scroll-mt-20"
      >
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b tim-divider">
            <div>
              <p className="font-mono text-xs font-semibold tim-accent-text">
                Day 0–3 Team Launch Checklist
              </p>
              <h3 className="text-xl font-extrabold mt-1">
                5 Conversion Essentials Active on theitmechanics.com
              </h3>
            </div>
            <div className="font-mono text-sm font-bold tim-accent-text whitespace-nowrap shrink-0">
              {doneCount} / {siteTasks.length} Ready
            </div>
          </div>

          <div className="divide-y tim-divider">
            {siteTasks.map((task) => {
              const isChecked = checkedSet.has(task.id);
              return (
                <label
                  key={task.id}
                  className="flex items-start justify-between gap-4 py-3.5 cursor-pointer select-none"
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleSiteTask(task.id)}
                      className="mt-0.5 h-4 w-4 accent-rose-600 rounded shrink-0 cursor-pointer"
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        isChecked ? 'line-through tim-muted' : ''
                      }`}
                    >
                      {task.text}
                    </span>
                  </span>
                  <span className="font-mono text-xs tim-muted whitespace-nowrap shrink-0 pt-0.5">
                    {task.cadence}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Outreach UTM Link Builder */}
        <div className="pt-6 border-t tim-divider space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h4 className="text-base font-extrabold">
              Outreach UTM Link Builder
            </h4>
            <span className="font-mono text-xs tim-muted">
              Track which DM script drives booked calls on theitmechanics.com
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">Target Page</span>
              <select
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-xs font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
              >
                {TARGET_DOMAINS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">
                Outreach Source
              </span>
              <select
                value={utmSource}
                onChange={(e) => setUtmSource(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-xs font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
              >
                {UTM_SOURCES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">
                Hook / Asset Tag
              </span>
              <input
                type="text"
                value={utmMedium}
                onChange={(e) => setUtmMedium(e.target.value)}
                placeholder="e.g. trojan_reel"
                className="w-full rounded-lg px-3 py-2 text-xs font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
              />
            </label>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <code className="text-xs font-mono tim-muted break-all">
              {trackedUrl}
            </code>
            <button
              type="button"
              onClick={() =>
                handleCopy('utm-link', trackedUrl, 'Copied tracked UTM link!')
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tim-accent-bg cursor-pointer transition-colors min-h-[40px] whitespace-nowrap shrink-0"
            >
              {copiedId === 'utm-link' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {copiedId === 'utm-link' ? 'Copied UTM Link' : 'Copy UTM Link'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 Live Portfolio Proof Blocks */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-extrabold">
            Live Portfolio Proof Vault (Ready for Outreach &amp; Calls)
          </h3>
          <p className="text-xs tim-muted mt-0.5">
            Every shipped TIM project mapped to its target sales vertical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {caseProofs.map((proof) => {
            const isCopied = copiedId === proof.id;
            return (
              <article
                key={proof.id}
                className="rounded-2xl p-5 tim-surface flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold tim-accent-text">
                      {proof.vertical}
                    </span>
                    <span className="tim-muted">{proof.urlOrType}</span>
                  </div>
                  <h4 className="text-base font-extrabold">{proof.client}</h4>
                  <p className="text-xs tim-muted leading-relaxed">
                    {proof.outcomeSummary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      proof.id,
                      proof.copySnippet,
                      `Copied ${proof.client} case proof!`,
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg py-2 px-3.5 text-xs font-bold tim-surface-alt hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[38px]"
                >
                  {isCopied ? (
                    <Check
                      className="h-3.5 w-3.5 tim-accent-text"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="h-3.5 w-3.5 tim-accent-text"
                      aria-hidden="true"
                    />
                  )}
                  <span>{isCopied ? 'Copied Proof' : 'Copy Case Proof'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
