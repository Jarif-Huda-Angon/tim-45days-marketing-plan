import { useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  AGENCY_LINKS,
  DEFAULT_FUNNEL_ASSUMPTIONS,
  DEFAULT_SCHOLARBRIDGE_ASSUMPTIONS,
  GROWTH_PILLARS,
  INITIAL_SEED_LEADS,
  NIGHTLY_REPORT_QUOTAS,
  OFFER_LADDER,
  PORTFOLIO_CASE_PROOFS,
  SCHOLARBRIDGE_MONETIZATION_STEPS,
  SCRIPT_TEMPLATES,
  SITE_READINESS_TASKS,
  SPRINT_PHASES,
  TEAM_ROLES,
  type FunnelAssumptions,
  type LeadRecord,
  type PhaseKey,
  type ScholarBridgeAssumptions,
} from './data/blueprintData';
import {
  calculateConversionFunnel,
  calculateScholarBridgeRevenue,
  computeTeamProgress,
  filterRoadmapPhases,
  formatNightlyQuotaReport,
  formatStandupSummary,
  getNextLeadStage,
  summarizePipeline,
  type NewLeadInput,
} from './utils/blueprintLogic';
import { HeaderBar } from './components/HeaderBar';
import { HeroFlywheelSection } from './components/HeroFlywheelSection';
import { LaunchPrepSection } from './components/LaunchPrepSection';
import { ExecutionSection } from './components/ExecutionSection';
import { OffersAndCalculatorSection } from './components/OffersAndCalculatorSection';
import { PipelineAndArsenalSection } from './components/PipelineAndArsenalSection';

const STORAGE_KEYS = {
  theme: 'tim_blueprint_theme_v1',
  siteReady: 'tim_blueprint_site_ready_v1',
  quotas: 'tim_blueprint_quotas_v1',
  leads: 'tim_blueprint_leads_v1',
  assumptions: 'tim_blueprint_assumptions_v1',
  scholarAssumptions: 'tim_blueprint_scholar_v1',
};

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [checkedSiteIds, setCheckedSiteIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_KEYS.siteReady, []),
  );

  const [checkedQuotaIds, setCheckedQuotaIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_KEYS.quotas, []),
  );

  const [leads, setLeads] = useState<LeadRecord[]>(() =>
    readStoredJson<LeadRecord[]>(STORAGE_KEYS.leads, INITIAL_SEED_LEADS),
  );

  const [assumptions, setAssumptions] = useState<FunnelAssumptions>(() =>
    readStoredJson<FunnelAssumptions>(
      STORAGE_KEYS.assumptions,
      DEFAULT_FUNNEL_ASSUMPTIONS,
    ),
  );

  const [scholarAssumptions, setScholarAssumptions] =
    useState<ScholarBridgeAssumptions>(() =>
      readStoredJson<ScholarBridgeAssumptions>(
        STORAGE_KEYS.scholarAssumptions,
        DEFAULT_SCHOLARBRIDGE_ASSUMPTIONS,
      ),
    );

  const [selectedPhase, setSelectedPhase] = useState<'all' | PhaseKey>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const companyInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.theme,
        isDark ? 'dark' : 'light',
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.siteReady,
        JSON.stringify(checkedSiteIds),
      );
    } catch {
      // Ignore
    }
  }, [checkedSiteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.quotas,
        JSON.stringify(checkedQuotaIds),
      );
    } catch {
      // Ignore
    }
  }, [checkedQuotaIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
    } catch {
      // Ignore
    }
  }, [leads]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.assumptions,
        JSON.stringify(assumptions),
      );
    } catch {
      // Ignore
    }
  }, [assumptions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.scholarAssumptions,
        JSON.stringify(scholarAssumptions),
      );
    } catch {
      // Ignore
    }
  }, [scholarAssumptions]);

  const teamProgress = useMemo(
    () => computeTeamProgress(TEAM_ROLES, checkedQuotaIds),
    [checkedQuotaIds],
  );

  const visiblePhases = useMemo(
    () => filterRoadmapPhases(SPRINT_PHASES, selectedPhase),
    [selectedPhase],
  );

  const projection = useMemo(
    () => calculateConversionFunnel(assumptions),
    [assumptions],
  );

  const scholarProjection = useMemo(
    () => calculateScholarBridgeRevenue(scholarAssumptions),
    [scholarAssumptions],
  );

  const pipelineSummary = useMemo(() => summarizePipeline(leads), [leads]);

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }

  function copyToClipboard(text: string, message: string) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(message))
        .catch(() => fallbackCopy(text, message));
      return;
    }
    fallbackCopy(text, message);
  }

  function fallbackCopy(text: string, message: string) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(message);
    } catch {
      showToast('Press Ctrl+C to copy');
    }
    document.body.removeChild(temp);
  }

  function toggleSiteTask(id: string) {
    setCheckedSiteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function toggleQuota(id: string) {
    setCheckedQuotaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleResetQuotas() {
    setCheckedQuotaIds([]);
    showToast('Daily quotas reset for a fresh sprint day');
  }

  function handleAddLead(input: NewLeadInput) {
    const newLead: LeadRecord = {
      id: `lead-${Date.now()}`,
      company: input.company.trim(),
      contactName: input.contactName.trim(),
      vertical: input.vertical,
      channel: input.channel,
      stage: 'DM Sent',
      estimatedValueEur: input.estimatedValueEur,
      lastTouchNote: input.lastTouchNote.trim(),
      updatedAt: 'Today',
    };
    setLeads((prev) => [newLead, ...prev]);
    showToast(`Added ${newLead.company} to pipeline`);
  }

  function handleAdvanceLead(id: string) {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id
          ? { ...lead, stage: getNextLeadStage(lead.stage), updatedAt: 'Today' }
          : lead,
      ),
    );
  }

  function handleDeleteLead(id: string) {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
    showToast('Prospect removed from pipeline');
  }

  function handleJumpToAddLead() {
    const el = document.getElementById('pipeline');
    el?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      companyInputRef.current?.focus();
    }, 350);
  }

  function handleCopyStandup() {
    const summary = formatStandupSummary({
      teamProgress,
      siteReadyDone: checkedSiteIds.length,
      siteReadyTotal: SITE_READINESS_TASKS.length,
      pipeline: pipelineSummary,
    });
    copyToClipboard(summary, 'Copied daily standup summary!');
  }

  function handleCopyNightlyReport() {
    const report = formatNightlyQuotaReport(pipelineSummary);
    copyToClipboard(report, 'Copied 4-number nightly WhatsApp report!');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderBar onJumpToAddLead={handleJumpToAddLead} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 space-y-16">
        <HeroFlywheelSection
          pillars={GROWTH_PILLARS}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onCopyStandup={handleCopyStandup}
        />

        <LaunchPrepSection
          siteTasks={SITE_READINESS_TASKS}
          checkedSiteIds={checkedSiteIds}
          onToggleSiteTask={toggleSiteTask}
          caseProofs={PORTFOLIO_CASE_PROOFS}
          onCopy={copyToClipboard}
        />

        <ExecutionSection
          roles={TEAM_ROLES}
          nightlyQuotas={NIGHTLY_REPORT_QUOTAS}
          onCopyNightlyReport={handleCopyNightlyReport}
          checkedQuotaIds={checkedQuotaIds}
          teamProgress={teamProgress}
          onToggleQuota={toggleQuota}
          onResetQuotas={handleResetQuotas}
          phases={visiblePhases}
          selectedPhase={selectedPhase}
          onSelectPhase={setSelectedPhase}
        />

        <OffersAndCalculatorSection
          offers={OFFER_LADDER}
          scholarSteps={SCHOLARBRIDGE_MONETIZATION_STEPS}
          assumptions={assumptions}
          projection={projection}
          onChangeAssumptions={setAssumptions}
          scholarAssumptions={scholarAssumptions}
          scholarProjection={scholarProjection}
          onChangeScholarAssumptions={setScholarAssumptions}
        />

        <PipelineAndArsenalSection
          leads={leads}
          pipelineSummary={pipelineSummary}
          onAddLead={handleAddLead}
          onAdvanceLead={handleAdvanceLead}
          onDeleteLead={handleDeleteLead}
          companyInputRef={companyInputRef}
          links={AGENCY_LINKS}
          scripts={SCRIPT_TEMPLATES}
          onCopy={copyToClipboard}
        />
      </main>

      <footer className="mt-16 border-t tim-divider py-8">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs font-mono tim-muted">
          <div className="inline-flex items-center gap-2.5">
            <img
              src="/assets/aistudio/unnamed_1e4275f0.webp"
              alt="TIM emblem"
              className="h-6 w-6 rounded-md object-cover bg-black border border-white/15 shrink-0"
            />
            <span>
              Think · Innovate · Make Impact —{' '}
              <a
                href="https://theitmechanics.com"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-[var(--text-primary)]"
              >
                theitmechanics.com
              </a>
            </span>
          </div>
          <div>Think Simple || Create Unique</div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-white shadow-xl tim-accent-bg"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
