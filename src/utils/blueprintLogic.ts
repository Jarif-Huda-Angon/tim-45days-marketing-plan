import type {
  FunnelAssumptions as BlueprintFunnelAssumptions,
  LeadRecord as BlueprintLeadRecord,
  LeadStage as BlueprintLeadStage,
  LeadVertical as BlueprintLeadVertical,
  OutreachChannel as BlueprintOutreachChannel,
  PhaseKey as BlueprintPhaseKey,
  ScholarBridgeAssumptions as BlueprintScholarBridgeAssumptions,
  SprintPhase as BlueprintSprintPhase,
  TeamRole as BlueprintTeamRole,
} from '../data/blueprintData';

export const LEAD_STAGE_ORDER: BlueprintLeadStage[] = [
  'DM Sent',
  'Warm Reply',
  'Loom Audit',
  'Call Booked',
  'Closed Won',
];

export interface FunnelProjection {
  replies: number;
  audits: number;
  calls: number;
  closedDeals: number;
  projectedRevenueEur: number;
}

export interface ScholarBridgeProjection {
  candidates: number;
  freeUsers: number;
  paidSubscribers: number;
  monthlyRevenueUsd: number;
  annualRunRateUsd: number;
}

export function calculateConversionFunnel(
  assumptions: BlueprintFunnelAssumptions,
): FunnelProjection {
  const prospects = Math.max(0, Math.round(assumptions.prospectsContacted));
  const replyRate = clampPct(assumptions.replyRatePct) / 100;
  const auditRate = clampPct(assumptions.auditRatePct) / 100;
  const callRate = clampPct(assumptions.callRatePct) / 100;
  const closeRate = clampPct(assumptions.closeRatePct) / 100;
  const avgDeal = Math.max(0, assumptions.avgDealEur);

  const replies = Math.round(prospects * replyRate);
  const audits = Math.round(replies * auditRate);
  const calls = Math.round(audits * callRate);
  const closedDeals = Math.round(calls * closeRate);
  const projectedRevenueEur = closedDeals * avgDeal;

  return {
    replies,
    audits,
    calls,
    closedDeals,
    projectedRevenueEur,
  };
}

export function calculateScholarBridgeRevenue(
  assumptions: BlueprintScholarBridgeAssumptions,
): ScholarBridgeProjection {
  const candidates = Math.max(0, Math.round(assumptions.candidatesTargeted));
  const conversionRate = clampPct(assumptions.paidConversionPct) / 100;
  const price = Math.max(0, assumptions.monthlyPriceUsd);

  const paidSubscribers = Math.round(candidates * conversionRate);
  const freeUsers = Math.max(0, candidates - paidSubscribers);
  const monthlyRevenueUsd = Math.round(paidSubscribers * price);
  const annualRunRateUsd = monthlyRevenueUsd * 12;

  return {
    candidates,
    freeUsers,
    paidSubscribers,
    monthlyRevenueUsd,
    annualRunRateUsd,
  };
}

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export interface TeamProgressSummary {
  completedCount: number;
  totalCount: number;
  completionPct: number;
  byRole: Record<string, { completed: number; total: number }>;
}

export function computeTeamProgress(
  roles: BlueprintTeamRole[],
  checkedIds: string[],
): TeamProgressSummary {
  const checkedSet = new Set(checkedIds);
  let completedCount = 0;
  let totalCount = 0;
  const byRole: Record<string, { completed: number; total: number }> = {};

  for (const role of roles) {
    let roleDone = 0;
    for (const q of role.quotas) {
      totalCount += 1;
      if (checkedSet.has(q.id)) {
        completedCount += 1;
        roleDone += 1;
      }
    }
    byRole[role.id] = { completed: roleDone, total: role.quotas.length };
  }

  const completionPct =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    completionPct,
    byRole,
  };
}

export function filterRoadmapPhases(
  phases: BlueprintSprintPhase[],
  selected: 'all' | BlueprintPhaseKey,
): BlueprintSprintPhase[] {
  if (selected === 'all') return phases;
  return phases.filter((phase) => phase.key === selected);
}

export interface PipelineSummary {
  totalLeads: number;
  callsOrWon: number;
  closedWonCount: number;
  activePipelineEur: number;
  closedRevenueEur: number;
  stageCounts: Record<BlueprintLeadStage, number>;
}

export function summarizePipeline(leads: BlueprintLeadRecord[]): PipelineSummary {
  const stageCounts: Record<BlueprintLeadStage, number> = {
    'DM Sent': 0,
    'Warm Reply': 0,
    'Loom Audit': 0,
    'Call Booked': 0,
    'Closed Won': 0,
  };

  let activePipelineEur = 0;
  let closedRevenueEur = 0;
  let callsOrWon = 0;

  for (const lead of leads) {
    stageCounts[lead.stage] += 1;
    const value = Math.max(0, lead.estimatedValueEur || 0);
    if (lead.stage === 'Closed Won') {
      closedRevenueEur += value;
      callsOrWon += 1;
    } else {
      activePipelineEur += value;
      if (lead.stage === 'Call Booked') {
        callsOrWon += 1;
      }
    }
  }

  return {
    totalLeads: leads.length,
    callsOrWon,
    closedWonCount: stageCounts['Closed Won'],
    activePipelineEur,
    closedRevenueEur,
    stageCounts,
  };
}

export function getNextLeadStage(stage: BlueprintLeadStage): BlueprintLeadStage {
  const idx = LEAD_STAGE_ORDER.indexOf(stage);
  if (idx === -1 || idx >= LEAD_STAGE_ORDER.length - 1) {
    return stage;
  }
  return LEAD_STAGE_ORDER[idx + 1];
}

export interface NewLeadInput {
  company: string;
  contactName: string;
  vertical: BlueprintLeadVertical;
  channel: BlueprintOutreachChannel;
  estimatedValueEur: number;
  lastTouchNote: string;
}

export interface LeadValidationResult {
  valid: boolean;
  error?: string;
}

export function validateNewLead(input: NewLeadInput): LeadValidationResult {
  if (!input.company.trim()) {
    return { valid: false, error: 'Enter a company or agency name.' };
  }
  if (!input.contactName.trim()) {
    return { valid: false, error: 'Enter a contact person or handle.' };
  }
  if (!Number.isFinite(input.estimatedValueEur) || input.estimatedValueEur < 0) {
    return { valid: false, error: 'Estimated deal value must be €0 or higher.' };
  }
  return { valid: true };
}

export function filterPipelineLeads(
  leads: BlueprintLeadRecord[],
  stageFilter: 'all' | BlueprintLeadStage,
  searchQuery: string,
): BlueprintLeadRecord[] {
  const q = searchQuery.trim().toLowerCase();
  return leads.filter((lead) => {
    const matchesStage = stageFilter === 'all' || lead.stage === stageFilter;
    if (!matchesStage) return false;
    if (!q) return true;
    return (
      lead.company.toLowerCase().includes(q) ||
      lead.contactName.toLowerCase().includes(q) ||
      lead.vertical.toLowerCase().includes(q) ||
      lead.lastTouchNote.toLowerCase().includes(q)
    );
  });
}

export function formatStandupSummary(params: {
  teamProgress: TeamProgressSummary;
  siteReadyDone: number;
  siteReadyTotal: number;
  pipeline: PipelineSummary;
}): string {
  const { teamProgress, siteReadyDone, siteReadyTotal, pipeline } = params;
  return [
    'TIM 45-Day Sprint Standup Summary (theitmechanics.com)',
    `- Agency Site Readiness: ${siteReadyDone}/${siteReadyTotal} items complete`,
    `- Daily Team Quotas: ${teamProgress.completedCount}/${teamProgress.totalCount} (${teamProgress.completionPct}%)`,
    `- Pipeline Leads: ${pipeline.totalLeads} total | ${pipeline.stageCounts['Call Booked']} Calls Booked | ${pipeline.closedWonCount} Closed Won`,
    `- Revenue: €${pipeline.closedRevenueEur.toLocaleString('en-US')} Closed | €${pipeline.activePipelineEur.toLocaleString('en-US')} Active Pipeline`,
  ].join('\n');
}

export function buildUtmUrl(params: {
  baseUrl: string;
  source: string;
  medium: string;
  campaign: string;
}): string {
  const cleanBase = params.baseUrl.trim() || 'https://theitmechanics.com';
  const url = new URL(cleanBase);
  url.searchParams.set('utm_source', params.source.trim() || 'ig_dm');
  url.searchParams.set('utm_medium', params.medium.trim() || 'outreach');
  url.searchParams.set('utm_campaign', params.campaign.trim() || '45day_sprint');
  return url.toString();
}

export function formatNightlyQuotaReport(pipeline: PipelineSummary): string {
  return [
    'TIM Nightly Marketing Check-In (WhatsApp / Notion)',
    '1. Cyprus Real Estate Outbound (Manzar Bhai): 15 / 15 Trojan Horse DMs/emails sent',
    '2. LinkedIn Warm-Up & Outreach (Fahim Bhai + Manzar Bhai): 15 / 15 comments + 15 / 15 value DMs sent',
    '3. ScholarBridge Distribution (Fahim Bhai): 5 / 5 student community posts / short demos with Play Store link',
    `4. Pipeline Tracker Updated: ${pipeline.stageCounts['Warm Reply']} Warm | ${pipeline.stageCounts['Loom Audit']} Audit Sent | ${pipeline.stageCounts['Call Booked']} Call Booked`,
  ].join('\n');
}
