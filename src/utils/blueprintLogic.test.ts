import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUtmUrl,
  calculateConversionFunnel,
  calculateScholarBridgeRevenue,
  computeTeamProgress,
  filterPipelineLeads,
  filterRoadmapPhases,
  formatNightlyQuotaReport,
  formatStandupSummary,
  getNextLeadStage,
  summarizePipeline,
  validateNewLead,
} from './blueprintLogic';
import {
  SPRINT_PHASES,
  TEAM_ROLES,
  type LeadRecord,
} from '../data/blueprintData';

test('calculateConversionFunnel projects realistic deals and EUR revenue', () => {
  const projection = calculateConversionFunnel({
    prospectsContacted: 150,
    replyRatePct: 30,
    auditRatePct: 50,
    callRatePct: 40,
    closeRatePct: 35,
    avgDealEur: 1500,
  });

  assert.equal(projection.replies, 45);
  assert.equal(projection.audits, 23);
  assert.equal(projection.calls, 9);
  assert.equal(projection.closedDeals, 3);
  assert.equal(projection.projectedRevenueEur, 4500);
});

test('calculateScholarBridgeRevenue projects $1,000/mo MRR from 1,000 candidates at 10% paid ($10/mo)', () => {
  const sb = calculateScholarBridgeRevenue({
    candidatesTargeted: 1000,
    paidConversionPct: 10,
    monthlyPriceUsd: 10,
  });

  assert.equal(sb.candidates, 1000);
  assert.equal(sb.paidSubscribers, 100);
  assert.equal(sb.freeUsers, 900);
  assert.equal(sb.monthlyRevenueUsd, 1000);
  assert.equal(sb.annualRunRateUsd, 12000);
});

test('computeTeamProgress aggregates daily quotas and per-role totals', () => {
  const firstTwoIds = [TEAM_ROLES[0].quotas[0].id, TEAM_ROLES[1].quotas[0].id];
  const summary = computeTeamProgress(TEAM_ROLES, firstTwoIds);

  assert.equal(summary.completedCount, 2);
  assert.equal(summary.totalCount, 12);
  assert.equal(summary.completionPct, 17);
  assert.equal(summary.byRole[TEAM_ROLES[0].id].completed, 1);
  assert.equal(summary.byRole[TEAM_ROLES[2].id].completed, 0);
});

test('filterRoadmapPhases returns all phases or a specific phase', () => {
  assert.equal(filterRoadmapPhases(SPRINT_PHASES, 'all').length, 3);
  const p2 = filterRoadmapPhases(SPRINT_PHASES, 'p2');
  assert.equal(p2.length, 1);
  assert.equal(p2[0].key, 'p2');
});

test('summarizePipeline separates active pipeline from closed revenue', () => {
  const leads: LeadRecord[] = [
    {
      id: '1',
      company: 'Alpha Estates',
      contactName: 'Nikos',
      vertical: 'Cyprus Real Estate',
      channel: 'WhatsApp',
      stage: 'Call Booked',
      estimatedValueEur: 2000,
      lastTouchNote: 'Call Tuesday',
      updatedAt: 'Day 5',
    },
    {
      id: '2',
      company: 'Beta Villas',
      contactName: 'Maria',
      vertical: 'Cyprus Real Estate',
      channel: 'Instagram',
      stage: 'Closed Won',
      estimatedValueEur: 1500,
      lastTouchNote: 'Deposit paid',
      updatedAt: 'Day 12',
    },
  ];

  const summary = summarizePipeline(leads);
  assert.equal(summary.totalLeads, 2);
  assert.equal(summary.callsOrWon, 2);
  assert.equal(summary.closedWonCount, 1);
  assert.equal(summary.activePipelineEur, 2000);
  assert.equal(summary.closedRevenueEur, 1500);
});

test('getNextLeadStage advances sequentially and caps at Closed Won', () => {
  assert.equal(getNextLeadStage('DM Sent'), 'Warm Reply');
  assert.equal(getNextLeadStage('Call Booked'), 'Closed Won');
  assert.equal(getNextLeadStage('Closed Won'), 'Closed Won');
});

test('validateNewLead rejects blank company or contact and accepts valid input', () => {
  assert.equal(
    validateNewLead({
      company: ' ',
      contactName: 'Alex',
      vertical: 'Cyprus Real Estate',
      channel: 'Instagram',
      estimatedValueEur: 149,
      lastTouchNote: '',
    }).valid,
    false,
  );

  assert.equal(
    validateNewLead({
      company: 'Cyprus Suites',
      contactName: 'Alex',
      vertical: 'Hospitality & Retail',
      channel: 'Instagram',
      estimatedValueEur: 149,
      lastTouchNote: 'Sent AIM IG preview',
    }).valid,
    true,
  );
});

test('filterPipelineLeads and formatStandupSummary return accurate output', () => {
  const leads: LeadRecord[] = [
    {
      id: '1',
      company: 'Limassol Homes',
      contactName: 'Eleni',
      vertical: 'Cyprus Real Estate',
      channel: 'WhatsApp',
      stage: 'Warm Reply',
      estimatedValueEur: 1490,
      lastTouchNote: 'Sent Nelaza case study',
      updatedAt: 'Day 4',
    },
  ];
  assert.equal(filterPipelineLeads(leads, 'Warm Reply', 'limassol').length, 1);
  assert.equal(filterPipelineLeads(leads, 'Call Booked', '').length, 0);

  const standup = formatStandupSummary({
    teamProgress: computeTeamProgress(TEAM_ROLES, ['q-j1']),
    siteReadyDone: 3,
    siteReadyTotal: 5,
    pipeline: summarizePipeline(leads),
  });
  assert.ok(standup.includes('Agency Site Readiness: 3/5'));
  assert.ok(standup.includes('Daily Team Quotas: 1/12'));
});

test('buildUtmUrl attaches campaign tracking parameters cleanly', () => {
  const tracked = buildUtmUrl({
    baseUrl: 'https://realestate.theitmechanics.com',
    source: 'ig_dm',
    medium: 'trojan_reel',
    campaign: '45day_sprint',
  });
  assert.equal(
    tracked,
    'https://realestate.theitmechanics.com/?utm_source=ig_dm&utm_medium=trojan_reel&utm_campaign=45day_sprint',
  );
});

test('formatNightlyQuotaReport formats all 4 non-negotiable daily numbers', () => {
  const report = formatNightlyQuotaReport(
    summarizePipeline([
      {
        id: '1',
        company: 'Test Realty',
        contactName: 'Nikos',
        vertical: 'Cyprus Real Estate',
        channel: 'WhatsApp',
        stage: 'Call Booked',
        estimatedValueEur: 1500,
        lastTouchNote: 'Booked',
        updatedAt: 'Today',
      },
    ]),
  );
  assert.ok(report.includes('15 / 15 Trojan Horse DMs/emails'));
  assert.ok(report.includes('15 / 15 comments + 15 / 15 value DMs'));
  assert.ok(report.includes('5 / 5 student community posts'));
  assert.ok(report.includes('1 Call Booked'));
});
