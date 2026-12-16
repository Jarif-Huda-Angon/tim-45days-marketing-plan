import { useState, type FormEvent, type RefObject } from 'react';
import { ArrowUpRight, Check, Copy, Plus, Search, Trash2 } from 'lucide-react';
import type {
  AgencyLink,
  LeadRecord,
  LeadStage,
  LeadVertical,
  OutreachChannel,
  ScriptTemplate,
} from '../data/blueprintData';
import {
  LEAD_STAGE_ORDER,
  filterPipelineLeads,
  validateNewLead,
  type NewLeadInput,
  type PipelineSummary,
} from '../utils/blueprintLogic';

interface PipelineAndArsenalSectionProps {
  leads: LeadRecord[];
  pipelineSummary: PipelineSummary;
  onAddLead: (input: NewLeadInput) => void;
  onAdvanceLead: (id: string) => void;
  onDeleteLead: (id: string) => void;
  companyInputRef: RefObject<HTMLInputElement | null>;
  links: AgencyLink[];
  scripts: ScriptTemplate[];
  onCopy: (text: string, message: string) => void;
}

export function PipelineAndArsenalSection({
  leads,
  pipelineSummary,
  onAddLead,
  onAdvanceLead,
  onDeleteLead,
  companyInputRef,
  links,
  scripts,
  onCopy,
}: PipelineAndArsenalSectionProps) {
  const [stageFilter, setStageFilter] = useState<'all' | LeadStage>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [scriptCategory, setScriptCategory] = useState<
    'first-touch' | 'follow-up' | 'objection'
  >('first-touch');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Add Lead form state
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [vertical, setVertical] = useState<LeadVertical>('Cyprus Real Estate');
  const [channel, setChannel] = useState<OutreachChannel>('Instagram');
  const [estimatedValueEur, setEstimatedValueEur] = useState('1490');
  const [lastTouchNote, setLastTouchNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const visibleLeads = filterPipelineLeads(leads, stageFilter, searchQuery);
  const visibleScripts = scripts.filter((s) => s.category === scriptCategory);

  function handleSubmitLead(e: FormEvent) {
    e.preventDefault();
    const numericVal = Number(estimatedValueEur);
    const input: NewLeadInput = {
      company,
      contactName,
      vertical,
      channel,
      estimatedValueEur: Number.isFinite(numericVal) ? numericVal : -1,
      lastTouchNote,
    };

    const validation = validateNewLead(input);
    if (!validation.valid) {
      setFormError(validation.error ?? 'Please check the prospect details.');
      return;
    }

    setFormError(null);
    onAddLead(input);
    setCompany('');
    setContactName('');
    setLastTouchNote('');
    setEstimatedValueEur('1490');
  }

  function triggerCopy(id: string, text: string, msg: string) {
    onCopy(text, msg);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  }

  return (
    <div className="space-y-16">
      {/* Live Lead & Outreach Pipeline Tracker */}
      <section id="pipeline" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold tim-accent-text">
              07. Live Execution Tracker
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Outreach Pipeline &amp; Deal Tracker
            </h2>
            <p className="text-xs tim-muted mt-1">
              Saved automatically in your browser. Log every Cyprus DM, Loom
              audit, and discovery call here.
            </p>
          </div>
        </div>

        {/* Pipeline Summary Row */}
        <div className="rounded-2xl p-5 tim-surface grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div>
            <div className="text-xs tim-muted">Total Tracked</div>
            <div className="text-xl font-extrabold font-mono mt-0.5">
              {pipelineSummary.totalLeads}
            </div>
          </div>
          <div>
            <div className="text-xs tim-muted">Calls Booked</div>
            <div className="text-xl font-extrabold font-mono mt-0.5">
              {pipelineSummary.stageCounts['Call Booked']}
            </div>
          </div>
          <div>
            <div className="text-xs tim-muted">Closed Won</div>
            <div className="text-xl font-extrabold font-mono tim-accent-text mt-0.5">
              {pipelineSummary.closedWonCount}
            </div>
          </div>
          <div>
            <div className="text-xs tim-muted">Active Pipeline</div>
            <div className="text-xl font-extrabold font-mono mt-0.5">
              €{pipelineSummary.activePipelineEur.toLocaleString('en-US')}
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="text-xs tim-muted">Closed Revenue</div>
            <div className="text-xl font-extrabold font-mono tim-accent-text mt-0.5">
              €{pipelineSummary.closedRevenueEur.toLocaleString('en-US')}
            </div>
          </div>
        </div>

        {/* Add New Prospect Form */}
        <form
          onSubmit={handleSubmitLead}
          noValidate
          className="rounded-2xl p-5 sm:p-6 tim-surface space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold">Add Prospect to Pipeline</h3>
            <span className="font-mono text-xs tim-muted">
              Starts at stage: DM Sent
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <label className="block space-y-1 lg:col-span-2">
              <span className="text-xs font-medium tim-muted">
                Agency / Business Name
              </span>
              <input
                ref={companyInputRef}
                type="text"
                placeholder="e.g. Larnaca Bay Realty"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-sm tim-surface-alt focus:outline-2 focus:outline-rose-500"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">
                Contact / Handle
              </span>
              <input
                type="text"
                placeholder="e.g. @giorgos_re"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-sm tim-surface-alt focus:outline-2 focus:outline-rose-500"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">Vertical</span>
              <select
                value={vertical}
                onChange={(e) => setVertical(e.target.value as LeadVertical)}
                className="w-full rounded-lg px-3 py-2 text-sm tim-surface-alt focus:outline-2 focus:outline-rose-500"
              >
                <option value="Cyprus Real Estate">Cyprus Real Estate</option>
                <option value="Hospitality & Retail">
                  Hospitality &amp; Retail
                </option>
                <option value="LinkedIn B2B">LinkedIn B2B</option>
                <option value="EdTech & SaaS">EdTech &amp; SaaS</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">Channel</span>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as OutreachChannel)}
                className="w-full rounded-lg px-3 py-2 text-sm tim-surface-alt focus:outline-2 focus:outline-rose-500"
              >
                <option value="Instagram">Instagram</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Email">Email</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium tim-muted">
                Est. Value (€)
              </span>
              <input
                type="number"
                min={0}
                step={50}
                value={estimatedValueEur}
                onChange={(e) => setEstimatedValueEur(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
              />
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
            <label className="block space-y-1 flex-1">
              <span className="text-xs font-medium tim-muted">
                Asset Sent / Next Action Note
              </span>
              <input
                type="text"
                placeholder="e.g. Sent 10s AIM villa reel + Nelaza link"
                value={lastTouchNote}
                onChange={(e) => setLastTouchNote(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-sm tim-surface-alt focus:outline-2 focus:outline-rose-500"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold tim-accent-bg cursor-pointer transition-colors min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Prospect</span>
            </button>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-semibold tim-accent-text">
              {formError}
            </p>
          )}
        </form>

        {/* Filter & Search + Pipeline Table */}
        <div className="rounded-2xl tim-surface overflow-hidden">
          <div className="p-4 sm:p-5 border-b tim-divider flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStageFilter('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                  stageFilter === 'all'
                    ? 'tim-accent-bg'
                    : 'tim-muted hover:text-[var(--text-primary)]'
                }`}
              >
                All ({leads.length})
              </button>
              {LEAD_STAGE_ORDER.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setStageFilter(stage)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                    stageFilter === stage
                      ? 'tim-accent-bg'
                      : 'tim-muted hover:text-[var(--text-primary)]'
                  }`}
                >
                  {stage} ({pipelineSummary.stageCounts[stage]})
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <Search
                className="h-4 w-4 tim-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search prospects"
                placeholder="Search company or note..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg pl-9 pr-3 py-2 text-xs tim-surface-alt focus:outline-2 focus:outline-rose-500"
              />
            </div>
          </div>

          {visibleLeads.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-semibold">No prospects match this view</p>
              <p className="text-xs tim-muted">
                Clear the stage filter or add a new Cyprus agency above.
              </p>
            </div>
          ) : (
            <div className="divide-y tim-divider">
              {visibleLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[var(--bg-surface-alt)]/50 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="font-bold text-[var(--text-primary)] text-sm font-sans">
                        {lead.company}
                      </span>
                      <span aria-hidden="true" className="tim-muted">
                        ·
                      </span>
                      <span className="tim-muted">{lead.contactName}</span>
                      <span aria-hidden="true" className="tim-muted">
                        ·
                      </span>
                      <span className="tim-muted">{lead.vertical}</span>
                      <span aria-hidden="true" className="tim-muted">
                        ·
                      </span>
                      <span className="tim-muted">{lead.channel}</span>
                    </div>
                    <p className="text-xs tim-muted truncate">
                      {lead.lastTouchNote || 'No outreach note logged yet.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <span className="font-mono text-xs font-bold">
                      €{lead.estimatedValueEur.toLocaleString('en-US')}
                    </span>

                    <span
                      className={`font-mono text-xs font-semibold ${
                        lead.stage === 'Closed Won' ||
                        lead.stage === 'Call Booked'
                          ? 'tim-accent-text'
                          : 'tim-muted'
                      }`}
                    >
                      {lead.stage}
                    </span>

                    {lead.stage !== 'Closed Won' && (
                      <button
                        type="button"
                        onClick={() => onAdvanceLead(lead.id)}
                        aria-label={`Advance stage for ${lead.company}`}
                        className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold tim-surface-alt hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[36px]"
                      >
                        <span>Advance</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteLead(lead.id)}
                      aria-label={`Delete ${lead.company}`}
                      className="inline-flex items-center justify-center rounded-lg p-2 tim-muted hover:text-[var(--accent)] cursor-pointer transition-colors min-h-[36px] min-w-[36px]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Unified Links & Multi-Stage Script Arsenal */}
      <section id="arsenal" className="space-y-8 scroll-mt-20">
        <div>
          <p className="font-mono text-xs font-semibold tim-accent-text">
            08. Ready-to-Use Marketer Toolkit
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Unified Links, Follow-Up Sequence &amp; Objection Playbook
          </h2>
          <p className="text-sm tim-muted mt-1">
            All proof lives under{' '}
            <span className="font-mono font-semibold text-[var(--text-primary)]">
              theitmechanics.com
            </span>{' '}
            plus ScholarBridge on Google Play. Click any button to copy
            instantly.
          </p>
        </div>

        {/* Unified Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((link) => {
            const isCopied = copiedId === link.id;
            return (
              <div
                key={link.id}
                className="rounded-2xl p-5 tim-surface flex flex-col justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="font-mono text-xs font-semibold tim-accent-text">
                    {link.category}
                  </div>
                  <h3 className="font-bold text-base">{link.title}</h3>
                  <p className="font-mono text-xs tim-muted truncate">
                    {link.urlDisplay}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    triggerCopy(
                      link.id,
                      link.copyValue,
                      `Copied ${link.title}!`,
                    )
                  }
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-lg py-2 px-4 text-xs font-bold cursor-pointer transition-colors min-h-[40px] ${
                    link.primary ? 'tim-accent-bg' : 'tim-surface-alt'
                  }`}
                >
                  {isCopied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isCopied ? 'Copied' : 'Copy Link & Proof'}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Scripts Filter Tabs */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold">
              Outreach &amp; Objection Scripts
            </h3>
            <div
              role="tablist"
              aria-label="Script categories"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl tim-surface"
            >
              {(
                [
                  { id: 'first-touch', label: 'First-Touch DMs (4)' },
                  { id: 'follow-up', label: '14-Day Follow-Ups (3)' },
                  { id: 'objection', label: 'Objection Handlers (3)' },
                ] as const
              ).map((tab) => {
                const active = scriptCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScriptCategory(tab.id)}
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleScripts.map((script) => {
              const isCopied = copiedId === script.id;
              return (
                <article
                  key={script.id}
                  className="rounded-2xl p-6 tim-surface flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="font-semibold tim-accent-text">
                        {script.label}
                      </span>
                      <span className="tim-muted">
                        {script.channel} · {script.timingOrTrigger}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed pt-2 border-t tim-divider">
                      {script.body}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      triggerCopy(
                        script.id,
                        script.body,
                        `Copied ${script.label}!`,
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-lg py-2.5 px-4 text-xs font-bold tim-surface-alt hover:border-[var(--accent)] cursor-pointer transition-colors min-h-[40px]"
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
                    <span>{isCopied ? 'Copied to Clipboard' : 'Copy Script'}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
