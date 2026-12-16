import { Check } from 'lucide-react';
import type {
  FunnelAssumptions,
  MonetizationStep,
  OfferTier,
  ScholarBridgeAssumptions,
} from '../data/blueprintData';
import type {
  FunnelProjection,
  ScholarBridgeProjection,
} from '../utils/blueprintLogic';

interface OffersAndCalculatorSectionProps {
  offers: OfferTier[];
  scholarSteps: MonetizationStep[];
  assumptions: FunnelAssumptions;
  projection: FunnelProjection;
  onChangeAssumptions: (next: FunnelAssumptions) => void;
  scholarAssumptions: ScholarBridgeAssumptions;
  scholarProjection: ScholarBridgeProjection;
  onChangeScholarAssumptions: (next: ScholarBridgeAssumptions) => void;
}

export function OffersAndCalculatorSection({
  offers,
  scholarSteps,
  assumptions,
  projection,
  onChangeAssumptions,
  scholarAssumptions,
  scholarProjection,
  onChangeScholarAssumptions,
}: OffersAndCalculatorSectionProps) {
  function updateField(field: keyof FunnelAssumptions, raw: string) {
    const num = Number(raw);
    if (Number.isNaN(num)) return;
    onChangeAssumptions({
      ...assumptions,
      [field]: num,
    });
  }

  function updateScholarField(
    field: keyof ScholarBridgeAssumptions,
    raw: string,
  ) {
    const num = Number(raw);
    if (Number.isNaN(num)) return;
    onChangeScholarAssumptions({
      ...scholarAssumptions,
      [field]: num,
    });
  }

  return (
    <div className="space-y-16">
      {/* Offer & Upsell Ladder + ScholarBridge App Earning Model */}
      <section id="offers" className="space-y-8 scroll-mt-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tim-accent-text">
            05. Trojan Horse &amp; Dual Revenue Model
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Agency Offer Ladder &amp; App Earning Model
          </h2>
          <p className="text-sm tim-muted mt-1.5 leading-relaxed">
            Every agency prospect enters at €0 with a custom AIM preview and
            scales into €149–€3,500+ builds, while ScholarBridge converts free
            student candidates into $10/month recurring SaaS subscribers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {offers.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-2xl p-6 flex flex-col justify-between space-y-6 ${
                tier.featured ? 'tim-surface-accent' : 'tim-surface'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold tim-accent-text">
                    {tier.step}
                  </span>
                  <span className="tim-muted">{tier.turnaround}</span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold">{tier.name}</h3>
                  <div className="text-2xl font-extrabold font-mono mt-1.5">
                    {tier.price}
                  </div>
                  <p className="text-xs tim-muted mt-1">{tier.audience}</p>
                </div>

                <ul className="space-y-2.5 pt-3 border-t tim-divider">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <Check
                        className="h-4 w-4 tim-accent-text shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t tim-divider text-xs tim-muted leading-relaxed">
                <span className="font-semibold text-[var(--text-primary)]">
                  Next step:{' '}
                </span>
                {tier.upsellBridge}
              </div>
            </article>
          ))}
        </div>

        {/* How We Create Earning by App (ScholarBridge $10/mo Plan) */}
        <div className="rounded-2xl p-6 sm:p-8 tim-surface space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b tim-divider">
            <div>
              <p className="font-mono text-xs font-semibold tim-accent-text">
                ScholarBridge App Monetization · $10/mo Student Plan
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                How We Create Recurring Earning by App
              </h3>
              <p className="text-xs tim-muted mt-1">
                Target 1,000 candidates on Google Play &amp; Web
                (scholarbridge.jaarif.com) and convert 10% into $10/month paid
                members.
              </p>
            </div>
            <div className="font-mono text-xs font-bold tim-accent-text">
              1,000 Candidates × 10% × $10 = $1,000/mo
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scholarSteps.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl p-5 tim-surface-alt flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="font-mono text-xs font-semibold tim-accent-text">
                    {stage.step}
                  </div>
                  <h4 className="text-base font-bold">{stage.title}</h4>
                  <p className="text-xs tim-muted leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
                <div className="pt-3 border-t tim-divider font-mono text-sm font-extrabold">
                  {stage.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 45-Day Revenue Calculators */}
      <section className="rounded-2xl p-6 sm:p-8 tim-surface space-y-8">
        {/* Calculator 1: Agency Funnel */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b tim-divider">
            <div>
              <p className="font-mono text-xs font-semibold tim-accent-text">
                06. Weekly Calibration Math
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
                45-Day Agency &amp; ScholarBridge Revenue Calculators
              </h2>
              <p className="text-xs tim-muted mt-1">
                Calibrate agency outreach rates and ScholarBridge candidate
                conversion every Friday.
              </p>
            </div>
            <div className="font-mono text-xs tim-muted">
              Agency Goal: 2–4 Core Clients
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Agency Controls */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Prospects Contacted (45 days)
                </span>
                <input
                  type="number"
                  min={10}
                  max={2000}
                  value={assumptions.prospectsContacted}
                  onChange={(e) =>
                    updateField('prospectsContacted', e.target.value)
                  }
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">Reply Rate (%)</span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={assumptions.replyRatePct}
                  onChange={(e) => updateField('replyRatePct', e.target.value)}
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Replies → Loom Audit (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={assumptions.auditRatePct}
                  onChange={(e) => updateField('auditRatePct', e.target.value)}
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Audits → Discovery Call (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={assumptions.callRatePct}
                  onChange={(e) => updateField('callRatePct', e.target.value)}
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Call Close Rate (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={assumptions.closeRatePct}
                  onChange={(e) => updateField('closeRatePct', e.target.value)}
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Average Deal Value (€)
                </span>
                <input
                  type="number"
                  min={100}
                  step={50}
                  value={assumptions.avgDealEur}
                  onChange={(e) => updateField('avgDealEur', e.target.value)}
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>
            </div>

            {/* Agency Outputs */}
            <div className="lg:col-span-5 rounded-xl p-5 tim-surface-alt space-y-4">
              <div className="text-xs font-mono font-semibold tim-accent-text">
                Projected Agency Output
              </div>

              <div className="divide-y tim-divider text-sm">
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">Warm Replies</span>
                  <span className="font-mono font-bold">
                    {projection.replies}
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">60-Sec Loom Audits Sent</span>
                  <span className="font-mono font-bold">
                    {projection.audits}
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">15-Min Discovery Calls</span>
                  <span className="font-mono font-bold">{projection.calls}</span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">Projected Closed Clients</span>
                  <span className="font-mono font-extrabold tim-accent-text">
                    {projection.closedDeals} Clients
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t tim-divider flex items-baseline justify-between">
                <span className="text-xs font-semibold tim-muted">
                  Projected Agency Sprint Revenue
                </span>
                <span className="text-2xl font-extrabold font-mono tim-accent-text">
                  €{projection.projectedRevenueEur.toLocaleString('en-US')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Calculator 2: ScholarBridge App Earnings */}
        <div className="pt-8 border-t tim-divider space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold">
                ScholarBridge App Recurring Earnings Calculator
              </h3>
              <p className="text-xs tim-muted mt-0.5">
                Model monthly app revenue from total student candidates, paid
                conversion rate, and $10/mo subscription pricing.
              </p>
            </div>
            <div className="font-mono text-xs tim-muted">
              Target: 1,000 Candidates · 10% Paid = $1,000/mo
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Student Candidates
                </span>
                <input
                  type="number"
                  min={50}
                  step={50}
                  value={scholarAssumptions.candidatesTargeted}
                  onChange={(e) =>
                    updateScholarField('candidatesTargeted', e.target.value)
                  }
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Paid Conversion (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={scholarAssumptions.paidConversionPct}
                  onChange={(e) =>
                    updateScholarField('paidConversionPct', e.target.value)
                  }
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">
                  Monthly Plan ($ / student)
                </span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={scholarAssumptions.monthlyPriceUsd}
                  onChange={(e) =>
                    updateScholarField('monthlyPriceUsd', e.target.value)
                  }
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm font-mono tim-surface-alt focus:outline-2 focus:outline-rose-500"
                />
              </label>
            </div>

            <div className="lg:col-span-5 rounded-xl p-5 tim-surface-alt space-y-4">
              <div className="text-xs font-mono font-semibold tim-accent-text">
                Projected ScholarBridge App Output
              </div>

              <div className="divide-y tim-divider text-sm">
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">Free Tier Candidates</span>
                  <span className="font-mono font-bold">
                    {scholarProjection.freeUsers.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">Paid Students ($10/mo Plan)</span>
                  <span className="font-mono font-extrabold tim-accent-text">
                    {scholarProjection.paidSubscribers.toLocaleString('en-US')}{' '}
                    Paid
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="tim-muted">Annualized Run-Rate (ARR)</span>
                  <span className="font-mono font-bold">
                    $
                    {scholarProjection.annualRunRateUsd.toLocaleString('en-US')}
                    /yr
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t tim-divider flex items-baseline justify-between">
                <span className="text-xs font-semibold tim-muted">
                  Monthly App Revenue (MRR)
                </span>
                <span className="text-2xl font-extrabold font-mono tim-accent-text">
                  ${scholarProjection.monthlyRevenueUsd.toLocaleString('en-US')}
                  /mo
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
