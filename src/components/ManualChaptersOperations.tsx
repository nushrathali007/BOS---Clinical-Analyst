import React, { useState } from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckSquare,
  Copy,
  Lock,
  MessageSquare,
  ShieldAlert,
  Square,
  Wifi,
} from 'lucide-react';
import {
  COPY_TEMPLATES,
  EXTERNAL_PORTALS,
  SHIFT_SCHEDULE,
  SYSTEMS_MATRIX,
  WEEK1_CHECKLIST,
  WEEK2_CHECKLIST,
} from '../data/manualData';

export function ChapterCommunicationTemplates() {
  const [selectedId, setSelectedId] = useState(COPY_TEMPLATES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selected = COPY_TEMPLATES.find((t) => t.id === selectedId) ?? COPY_TEMPLATES[0];

  const handleCopy = async (templateId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore if clipboard API blocked
    }
    setCopiedId(templateId);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 04 · Operations &amp; Logistics · Daily Cadence &amp; Messaging
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Communication Preferences &amp; Copyable Templates
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Dr. Gupta processes clinical updates fastest in concise, structured bullet points. Clock-in and clock-out updates are sent exclusively via Quo, while completed reports and stakeholder correspondence go through Client Gmail.
        </p>
      </div>

      {/* Channel Routing Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-[#03456D]" />
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Communication Channel Protocol
          </h3>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Communication Type</th>
                <th className="px-5 py-3">Required Platform</th>
                <th className="px-5 py-3">Operational Guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['Daily Shift Clock-In & Clock-Out', 'Quo Only (Oceans-provided)', 'Never use Gmail for shift clock-in/out. Mention general categories if many cases, or specific names at clock-out.'],
                ['Report Submission to Dr. Gupta', 'Client Gmail', 'Attach report + write point-wise summary (Diagnoses, Causation subpoints, Impairment, Requests).'],
                ['Routine Client Check-Ins', 'Client Gmail / Quo Text', 'Consolidate non-urgent questions for patient evaluation days when Dr. Gupta is most responsive.'],
                ['Urgent Clarification', 'Quo Call', 'Call directly only when an issue blocks immediate progress or an upcoming exam.'],
                ['Live Report Revisions', 'Google Meet (Screen Share)', 'Use screen share to incorporate Dr. Gupta’s edits in real time and capture rules for future cases.'],
                ['Stakeholders (Arrowhead / PPMC / OrganizeMed)', 'Client Gmail (Routine) · Quo (Urgent)', 'Direct open communication; Diver is typically CC’d unless private to Dr. Gupta.'],
                ['Weekly Summary Reports', 'Not Required', 'Daily Quo clock-in/out updates replace weekly summary emails.'],
              ].map(([type, plat, note]) => (
                <tr key={type}>
                  <td className="px-5 py-3.5 font-medium text-slate-900">{type}</td>
                  <td className="px-5 py-3.5 font-medium text-[#03456D] whitespace-nowrap">{plat}</td>
                  <td className="px-5 py-3.5 text-slate-600">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Copyable Template Studio */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              Ready-to-Use Message &amp; Email Studio
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Select a scenario to inspect formatting rules and copy cleanly to clipboard.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-1.5">
            {COPY_TEMPLATES.map((tpl) => {
              const active = tpl.id === selected.id;
              return (
                <button
                  type="button"
                  key={tpl.id}
                  onClick={() => setSelectedId(tpl.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#03456D] bg-[#EAF4F8] text-slate-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-semibold">{tpl.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{tpl.platform}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-medium text-[#03456D]">{selected.platform}</p>
                <h4 className="text-base font-semibold text-slate-950">{selected.label}</h4>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    selected.id,
                    selected.subject ? `Subject: ${selected.subject}\n\n${selected.body}` : selected.body
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#03456D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#023250] transition-colors whitespace-nowrap"
              >
                {copiedId === selected.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied to Clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Template
                  </>
                )}
              </button>
            </div>

            <div className="p-5 space-y-4 flex-1">
              <p className="text-xs leading-relaxed text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-200/70">
                <strong className="text-slate-800">When to use: </strong>
                {selected.whenToUse}
              </p>

              {selected.subject && (
                <div className="text-sm border-b border-slate-100 pb-2.5">
                  <span className="font-medium text-slate-500">Subject: </span>
                  <span className="font-semibold text-slate-900">{selected.subject}</span>
                </div>
              )}

              <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs leading-6 text-slate-800 overflow-x-auto">
                {selected.body}
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const QWO_LOGIN_TEMPLATE = `Logging on async + sync <MM/DD>
- Work on pending supplementals
- Work on pending QME prelims`;

const QWO_LOGOUT_TEMPLATE = `Logging off async + sync <MM/DD>
- Worked on [Applicant A] supplemental
- Worked on [Applicant B] QME prelim
- Worked on [Applicant C] QME prelim`;

export function ChapterLogisticsSchedule() {
  const [timeMode, setTimeMode] = useState<'standard' | 'dst'>('standard');
  const [copiedQwo, setCopiedQwo] = useState<'all' | 'login' | 'logout' | null>(null);

  const handleCopyQwo = async (key: 'all' | 'login' | 'logout', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore if clipboard API blocked
    }
    setCopiedQwo(key);
    setTimeout(() => setCopiedQwo(null), 1800);
  };

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 05 · Operations &amp; Logistics · Working Hours &amp; HR Procedures
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Shift Schedule, Leave Protocol &amp; Downtime
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          All 40 weekly working hours are synchronous with Dr. Gupta’s California (Pacific Time) schedule. There are no separately allocated asynchronous working hours for this client.
        </p>
      </div>

      {/* Interactive Schedule Switcher */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              Sri Lanka Standard Time (SLST, UTC+5:30) Synchronous Shift Schedule
            </h3>
          </div>

          <div className="inline-flex items-center rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setTimeMode('standard')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                timeMode === 'standard'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              US Standard Time (PST)
            </button>
            <button
              type="button"
              onClick={() => setTimeMode('dst')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                timeMode === 'dst'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              US Daylight Saving (PDT)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ['Working Week', 'Thursday – Monday'],
            ['Days Off', 'Tuesday & Wednesday'],
            ['Weekly Hours', '40 Hours (100% Sync)'],
            ['Client Time Zone', 'Pacific Time (CA)'],
          ].map(([label, val]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-950 tabular-nums">{val}</p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Shift Start Day</th>
                <th className="px-5 py-3">
                  {timeMode === 'standard' ? 'Active Hours (US Standard Time)' : 'Active Hours (US Daylight Saving Time)'}
                </th>
                <th className="px-5 py-3">Alternate Season Reference</th>
                <th className="px-5 py-3">Schedule Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {SHIFT_SCHEDULE.map((row) => {
                const isOff = row.status === 'Day Off';
                return (
                  <tr key={row.day} className={isOff ? 'bg-slate-50/70 text-slate-400' : ''}>
                    <td className={`px-5 py-3.5 font-medium ${isOff ? 'text-slate-500' : 'text-slate-950'}`}>
                      {row.day}
                    </td>
                    <td className={`px-5 py-3.5 font-mono text-xs font-semibold ${isOff ? 'text-slate-400' : 'text-[#03456D]'}`}>
                      {timeMode === 'standard' ? row.standard : row.dst}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                      {timeMode === 'standard' ? row.dst : row.standard}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium">
                      {row.status}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          Working days refer to the calendar day in Sri Lanka on which the overnight shift begins.
        </p>
      </section>

      {/* 12-Step Beginning-of-Shift Daily Sequence */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          12-Step Daily Shift Sequence
        </h3>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 text-sm text-slate-700">
            {[
              'Clock in through Quo (general categories or 1–2 specific cases).',
              'Check Arrowhead, PPMC, and OrganizeMed portals for new requests.',
              'Download incoming packets into sequential local applicant folders.',
              'Cross-reference upcoming evaluations against Google Calendar.',
              'Review pending due dates in the Case Tracker and backup Sheets.',
              'Flag any missing histories, RORs, or transcripts immediately.',
              'Triage the shift plan — tackle urgent or high-complexity cases first.',
              'Draft prelims, supplementals, or deposition briefs independently.',
              'Update assignment statuses in the Case Tracker as work progresses.',
              'Email completed reports to Dr. Gupta with concise point-wise summaries.',
              'Flip completed items & local folders to Green (Yellow if awaiting exam).',
              'Send end-of-shift clock-out summary via Quo listing every case worked.',
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#03456D] mt-0.5 tabular-nums">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quo Daily Login & Logout Format */}
      <section className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <MessageSquare className="h-5 w-5 text-[#03456D] mt-0.5 shrink-0" />
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                Quo Daily Login &amp; Logout Format
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Send at the start and end of every shift in Quo. Keep login messages concise with general work categories and list specific completed/progressed cases at logout.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              handleCopyQwo(
                'all',
                `${QWO_LOGIN_TEMPLATE}\n\n${QWO_LOGOUT_TEMPLATE}`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#03456D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#023250] transition-colors whitespace-nowrap"
          >
            {copiedQwo === 'all' ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Login &amp; Logout Format
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Login Chat Bubble */}
          <div className="rounded-xl border border-[#03456D]/15 bg-white p-4 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#03456D]" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                    Shift Login · Start of Day
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyQwo('login', QWO_LOGIN_TEMPLATE)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  {copiedQwo === 'login' ? (
                    <>
                      <Check className="h-3 w-3 text-[#03456D]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-slate-500" />
                      Copy Login
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3.5 flex justify-end">
                <div className="w-full rounded-2xl rounded-tr-sm bg-[#03456D] px-4 py-3 text-white shadow-sm">
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-white/95">
                    {QWO_LOGIN_TEMPLATE}
                  </pre>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-right text-[11px] text-slate-400">
              Sent via Quo · Clinical Analyst
            </p>
          </div>

          {/* Logout Chat Bubble */}
          <div className="rounded-xl border border-[#03456D]/15 bg-white p-4 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                    Shift Logout · End of Day
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyQwo('logout', QWO_LOGOUT_TEMPLATE)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  {copiedQwo === 'logout' ? (
                    <>
                      <Check className="h-3 w-3 text-[#03456D]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-slate-500" />
                      Copy Logout
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3.5 flex justify-end">
                <div className="w-full rounded-2xl rounded-tr-sm bg-[#03456D] px-4 py-3 text-white shadow-sm">
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-white/95">
                    {QWO_LOGOUT_TEMPLATE}
                  </pre>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-right text-[11px] text-slate-400">
              Sent via Quo · Clinical Analyst
            </p>
          </div>
        </div>
      </section>

      {/* Cancellations & Rescheduling SOP */}
      <section className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
        <h3 className="text-base font-semibold text-slate-950">
          Appointment Cancellations &amp; Rescheduling Protocol
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 text-sm text-slate-700">
          <ul className="space-y-1.5">
            <li>• Stakeholders send cancellation or rescheduling notices via email.</li>
            <li>• Verify whether the stakeholder updated Dr. Gupta’s Google Calendar; update manually if not.</li>
            <li>• Retain any completed preliminary report as-is until the rescheduled evaluation takes place.</li>
          </ul>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">Zero Billing Responsibility</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Cancellation charges, no-show fees, and billing calculations are handled automatically by Arrowhead, PPMC, and OrganizeMed directly with Dr. Gupta. The Diver never handles billing.
            </p>
          </div>
        </div>
      </section>

      {/* 5-Step Leave Application Workflow */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          5-Step Leave Application Procedure
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {[
            { step: '01', title: 'Client Approval', desc: 'Request leave dates directly from Dr. Sameer Gupta and confirm deadlines are covered.' },
            { step: '02', title: 'Screenshot Proof', desc: 'Capture a clear screenshot of Dr. Gupta’s written approval.' },
            { step: '03', title: 'Notify Pod Leader', desc: 'Forward the leave dates and approval screenshot to Rilwan (Oceans Pod Leader).' },
            { step: '04', title: 'Submit on MIHCM', desc: 'Log the formal HR leave application inside the Oceans MIHCM platform.' },
            { step: '05', title: 'Confirm Approval', desc: 'Verify formal HR approval in MIHCM before treating the leave as confirmed.' },
          ].map((s) => (
            <div key={s.step} className="rounded-xl border border-slate-200 bg-white p-5">
              <span className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">Step {s.step}</span>
              <h4 className="mt-1.5 text-sm font-semibold text-slate-950">{s.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* After-Hours & Productive Downtime */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-semibold text-slate-950">After-Hours Communication Policy</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            The Diver is not expected to respond outside scheduled synchronous hours. Dr. Gupta is comfortable with non-urgent messages being addressed on the next working day. Voluntary responses to urgent items remain purely discretionary.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
          <h3 className="text-base font-semibold text-slate-950">Productive Use of Open Hours</h3>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
            <li>• Search peer-reviewed causation studies on PubMed for recurring diagnoses.</li>
            <li>• Study AMA Guides impairment tables and Dr. Gupta’s historical report edits.</li>
            <li>• Maintain an organized local reference library and update BOS SOPs weekly.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ChapterSystemsSecurity() {
  const [catFilter, setCatFilter] = useState<'All' | 'Oceans' | 'Client' | 'Stakeholder' | 'Local & Reference'>('All');

  const filteredSystems = SYSTEMS_MATRIX.filter(
    (s) => catFilter === 'All' || s.category === catFilter
  );

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 06 · Operations &amp; Logistics · Systems, Access &amp; Compliance
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Systems, External Portals &amp; Data Confidentiality
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Every account has a clear provisioning owner. Both <strong>Quo</strong> and <strong>Check Point SASE VPN</strong> are provisioned directly by Oceans—not Dr. Gupta—while medical records stay strictly local on the Oceans-provided laptop.
        </p>
      </div>

      {/* Crucial Oceans Provisioning Callout */}
      <div className="rounded-xl border border-[#B8D7E6] bg-[#EAF4F8] p-5 flex items-start gap-3.5">
        <Wifi className="mt-0.5 h-5 w-5 shrink-0 text-[#03456D]" />
        <div className="text-sm text-slate-800">
          <p className="font-semibold text-[#03456D]">
            Verified Provisioning Rule: Quo &amp; Check Point SASE VPN Come from Oceans
          </p>
          <p className="mt-1 leading-relaxed">
            Both <strong>Quo</strong> (calls, SMS, shift clock-in/out) and <strong>Check Point SASE</strong> (VPN required to access external stakeholder portals) must be obtained directly from Oceans IT during onboarding. Test VPN connectivity to Arrowhead, PPMC, and OrganizeMed in Week 1.
          </p>
        </div>
      </div>

      {/* Quick-Access External Portals Grid */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          Quick-Access External Portals
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EXTERNAL_PORTALS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#03456D] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500">
                    {p.stakeholder} · <span className={p.status.includes('Paused') ? 'text-amber-700 font-semibold' : 'text-[#035D44] font-semibold'}>{p.status}</span>
                  </p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#03456D] transition-colors" />
                </div>
                <h4 className="mt-2 text-base font-semibold text-slate-950 group-hover:text-[#03456D]">
                  {p.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.scope}</p>
              </div>
              <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                {p.vpnNote}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Filterable Complete Systems Matrix */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Complete Systems &amp; Access Provisioning Matrix
          </h3>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['All', 'Oceans', 'Client', 'Stakeholder', 'Local & Reference'] as const).map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  catFilter === cat
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Platform / Tool</th>
                <th className="px-5 py-3">Operational Purpose</th>
                <th className="px-5 py-3">Provisioned By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSystems.map((item) => (
                <tr key={item.platform}>
                  <td className="px-5 py-3.5 font-medium text-slate-900 whitespace-nowrap">{item.platform}</td>
                  <td className="px-5 py-3.5 text-slate-600">{item.purpose}</td>
                  <td className="px-5 py-3.5 font-medium text-[#03456D] whitespace-nowrap">{item.provider}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Confidentiality & AI Security Guardrails */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-300 bg-white p-6">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">Local Storage &amp; Data Security</h3>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
            <li>• Store all templates, drafts, medical records, and reports strictly inside dedicated folders on the <strong>Oceans-provided laptop</strong>.</li>
            <li>• Use the Oceans laptop exclusively for work; never transfer files to personal devices.</li>
            <li>• Never connect external hard drives, USB sticks, or removable storage media.</li>
            <li>• Never upload patient records to cloud drives or online PDF conversion websites (use local Apple Preview or installed Word).</li>
            <li>• Transmit documents only via authorized Client Gmail to Dr. Gupta or authorized stakeholders.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-800" />
            <h3 className="text-base font-semibold text-amber-950">Strict Zero-PHI &amp; External Tool Guardrail</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-amber-900">
            Medical-legal opinions and clinical documentation rely strictly on verified primary sources (AMA Guides local PDF, PubMed, raw records, and physician feedback). Never upload or paste applicant-identifiable information into any unauthorized online service, converter, or public web tool.
          </p>
          <p className="mt-3 text-xs font-semibold text-amber-950">Strictly prohibited from leaving the Oceans laptop / authorized channels:</p>
          <p className="mt-1 text-xs leading-relaxed text-amber-900">
            Applicant names · Dates of birth · Addresses &amp; phone numbers · Medical record numbers · WCAB / ADJ claim numbers · Identifiable employers · Unredacted records · Original cover letters · Identifiable EAMS/EHR screenshots.
          </p>
          <p className="mt-3 pt-2.5 border-t border-amber-200 text-xs text-amber-900">
            <strong>Legacy Apps Script Note:</strong> Older Google Sheets columns (Event ID, Folder Link) supported a previous Workspace/Drive automation. Current confidential files remain strictly local on the Oceans laptop.
          </p>
        </div>
      </div>
    </div>
  );
}

interface OnboardingProps {
  completedIds: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
}

export function ChapterOnboarding({ completedIds, onToggleCheck }: OnboardingProps) {
  const week1Done = WEEK1_CHECKLIST.filter((_, i) => completedIds[`w1-${i}`]).length;
  const week2Done = WEEK2_CHECKLIST.filter((_, i) => completedIds[`w2-${i}`]).length;

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 07 · Operations &amp; Logistics · First Two Weeks &amp; Training Roadmap
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          First Two Weeks &amp; Onboarding Plan
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Modeled on the current Lead Specialist’s real onboarding path: 10 days of structured observation and guided drafting, followed by progressive independence over Months 1–3 with active physician feedback.
        </p>
      </div>

      {/* Learning Timeline */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          Expected Development Timeline
        </h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Period</th>
                <th className="px-5 py-3">Expected Development &amp; Milestones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['Days 1–5', 'Live observation of outgoing/training Diver, system provisioning (Quo, Check Point SASE VPN, portals), and report template anatomy.'],
                ['Days 6–10', 'Guided drafting of sample cases, chronological supporting record extraction, bold/underline formatting, and Q&A.'],
                ['Month 1', 'Independent preparation of prelims and supplementals with frequent physician review and feedback capture.'],
                ['Months 2–3', 'Refining impairment calibration, apportionment reasoning, and Dr. Gupta’s stylistic preferences. When complex edits are needed, Dr. Gupta typically asks the Diver to make the revision directly so the preference sticks—archive these locally for future reference.'],
                ['Beyond 3 Months', 'Full autonomous execution, proactive 1–2 month deadline buffering, and minimal revision requests.'],
              ].map(([period, desc]) => (
                <tr key={period}>
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#03456D] whitespace-nowrap">{period}</td>
                  <td className="px-5 py-3.5 text-slate-700">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Checklists */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <h3 className="text-base font-semibold text-slate-950">Week 1 — Observation &amp; Familiarization</h3>
            <span className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">
              {week1Done}/{WEEK1_CHECKLIST.length}
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {WEEK1_CHECKLIST.map((item, idx) => {
              const key = `w1-${idx}`;
              const checked = !!completedIds[key];
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => onToggleCheck(key)}
                  className="flex w-full items-start gap-3 rounded-lg p-2 text-left text-sm transition-colors hover:bg-slate-50"
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <span className={checked ? 'line-through text-slate-400' : 'text-slate-700'}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <h3 className="text-base font-semibold text-slate-950">Week 2 — Practical Application</h3>
            <span className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">
              {week2Done}/{WEEK2_CHECKLIST.length}
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {WEEK2_CHECKLIST.map((item, idx) => {
              const key = `w2-${idx}`;
              const checked = !!completedIds[key];
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => onToggleCheck(key)}
                  className="flex w-full items-start gap-3 rounded-lg p-2 text-left text-sm transition-colors hover:bg-slate-50"
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <span className={checked ? 'line-through text-slate-400' : 'text-slate-700'}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reference Library Matrix */}
      <section className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
        <h3 className="text-base font-semibold text-slate-950">
          Recommended Local Reference Library (Oceans Laptop Only)
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Retain at least one representative example per category locally to trace how Dr. Gupta’s clinical reasoning evolves across exams and supplemental records. All examples placed into shared training manuals must be fully de-identified.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">Report Categories (8)</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              <li>• QME Preliminary &amp; QME Finalized</li>
              <li>• QME Reevaluation &amp; AME Reports</li>
              <li>• SIBTF Preliminary &amp; SIBTF Finalized</li>
              <li>• Supplemental Reports &amp; Deposition Prep</li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">Clinical Specialties (8)</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              <li>• Hypertension &amp; Cardiovascular Conditions</li>
              <li>• Diabetes Mellitus &amp; Renal Conditions</li>
              <li>• Upper &amp; Lower Gastrointestinal Conditions</li>
              <li>• Respiratory, Dermatological &amp; Sleep Disorders</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
