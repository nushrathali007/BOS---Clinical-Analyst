import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckSquare,
  Copy,
  FileText,
  Mail,
  ShieldAlert,
  Square,
} from 'lucide-react';
import {
  CASE_TRACKER_URL,
  COPY_TEMPLATES,
  DEPO_CHECKLIST_ITEMS,
  PPMC_PORTAL_URL,
  QME_CHECKLIST_ITEMS,
  SIBTF_CHECKLIST_ITEMS,
} from '../data/manualData';
import { GlossarySearchPanel } from './GlossaryModal';

type ReportType = 'qme' | 'supplemental' | 'sibtf' | 'deposition';

interface ReferenceModeProps {
  completedIds: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onExitReference: () => void;
}

const REPORT_CONFIG: Record<
  ReportType,
  {
    label: string;
    subtitle: string;
    prepSteps: string[];
    trackerRule: string;
    checklistPrefix: string;
    checklistItems: string[];
    templateMatch: (label: string) => boolean;
    showRxCard?: boolean;
  }
> = {
  qme: {
    label: 'QME / AME',
    subtitle: 'Initial & Follow-Up Evaluations',
    prepSteps: [
      'Save packet in next sequential local folder (Yellow tag) and verify Cover Letter + EAMS.',
      'Clean negative Review of Systems, complete 2-pass ADLs, and highlight supporting ROR findings (bold + underline, dates plain).',
      'Initial: Leave medical opinions blank for Dr. Gupta with Word comments. Follow-Up: Carry forward all 7 prior sections & audit for contradictions.',
      'Post-exam: Populate Dr. Gupta’s findings, WPI %, apportionment, work restrictions, FMT, and diagnostic Prescriptions; remove all preliminary comments.',
    ],
    trackerRule: 'Prelim sent = Yellow (Completed – Prelim) · Post-exam finalized = Green (Completed – Initial / F/U)',
    checklistPrefix: 'qme',
    checklistItems: QME_CHECKLIST_ITEMS,
    templateMatch: (l) => /qme|ame|pending|missing/i.test(l),
    showRxCard: true,
  },
  supplemental: {
    label: 'Supplemental',
    subtitle: 'Comprehensive · Partial · Direct Q&A',
    prepSteps: [
      'Audit cover letter and inspect raw scanned PDFs independently (never rely solely on ROR).',
      'Choose archetype: Comprehensive (full finalization), Partial (specific systems), or Direct Q&A (attorney questions only).',
      'Embed cropped Cover Letter questions in Discussion and answer each explicitly.',
      'Generally use In-Report Prescriptions for diagnostic investigations and Written Requests for historical records (Rx optional when appropriate).',
    ],
    trackerRule: 'Emailed to Dr. Gupta = Green (Completed), even if future tests/records are requested · Blocker = Red (ISSUES)',
    checklistPrefix: 'supp-ref',
    checklistItems: [
      'Packet saved in sequential folder (Yellow) & cover letter addressed to Dr. Gupta',
      'Prior signed reports & raw PDFs audited independently alongside ROR',
      'Correct archetype selected (Comprehensive / Partial / Direct Q&A)',
      'Cover letter screenshot embedded & every attorney question answered',
      'Diagnostic Prescriptions & Written Record Requests clearly stated',
      'Point-wise summary email sent to Dr. Gupta & tracker marked Green',
    ],
    templateMatch: (l) => /supplemental|missing|records/i.test(l),
    showRxCard: true,
  },
  sibtf: {
    label: 'SIBTF',
    subtitle: 'Subsequent Injuries Benefits Trust Fund',
    prepSteps: [
      'Verify 35% subsequent-injury threshold via Cover Letter or EAMS and crop confirmation under Q2.',
      'Keep Historian top half intact; separate Subsequent Industrial Injury (A) from Pre-Existing Disability (B).',
      'Prelim: Exclude Work Restrictions and leave post-exam impairment ratings blank.',
      'Post-Exam Final: Attach Work Restrictions under Updated Current Diagnosis, populate WPI % & apportionment, and keep statutory disclaimers 100% verbatim.',
    ],
    trackerRule: 'Prelim sent = Yellow · Finalized & emailed = Green · Note: Verify July 2026 legislative status before new intake',
    checklistPrefix: 'sibtf',
    checklistItems: SIBTF_CHECKLIST_ITEMS,
    templateMatch: (l) => /sibtf|missing|records/i.test(l),
  },
  deposition: {
    label: 'Deposition',
    subtitle: '9-Section Internal Prep Brief',
    prepSteps: [
      'Build 2-column Case & Deposition Overview table (Applicant, WCAB/EAMS, Counsel, Latest Signed Report).',
      'Audit all prior attorney questions (Fully answered / Partially answered / Unanswered / Deferred).',
      'Trace unchanged opinions back to the original signed report where first stated (exact page citations).',
      'Zero post-deposition report duties unless a separate supplemental request arrives later.',
    ],
    trackerRule: 'Brief emailed to Dr. Gupta = Green (Completed – Deposition Prelim)',
    checklistPrefix: 'depo',
    checklistItems: DEPO_CHECKLIST_ITEMS,
    templateMatch: (l) => /depo|deposition/i.test(l),
  },
};

const QUICK_PORTALS = [
  { label: 'Case Tracker', url: CASE_TRACKER_URL },
  { label: 'Arrowhead ShareFile', url: 'https://arrowheadeval.sharefile.com/' },
  { label: 'PPMC Files', url: PPMC_PORTAL_URL },
  { label: 'EAMS Search', url: 'https://eams.dwc.ca.gov/WebEnhancement/' },
  { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
];

export function ReferenceModeWorkbench({
  completedIds,
  onToggleCheck,
  onExitReference,
}: ReferenceModeProps) {
  const [reportType, setReportType] = useState<ReportType>('qme');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const cfg = REPORT_CONFIG[reportType];
  const matchedTemplates = COPY_TEMPLATES.filter((t) => cfg.templateMatch(t.label));
  const templatesToShow = matchedTemplates.length > 0 ? matchedTemplates : COPY_TEMPLATES.slice(0, 3);

  const doneCount = cfg.checklistItems.filter(
    (_, idx) => completedIds[`${cfg.checklistPrefix}-${idx}`]
  ).length;

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <div className="space-y-6">
      {/* Compact Header & Report Type Selector */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#03456D]">
              Active Report Reference Mode
            </p>
            <h2 className="mt-0.5 text-2xl font-semibold tracking-tight text-slate-950">
              Daily Clinical Workbench
            </h2>
          </div>
          <button
            type="button"
            onClick={onExitReference}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#03456D] hover:text-[#03456D] transition-colors"
          >
            ← Back to Full Manual
          </button>
        </div>

        {/* Pinned Portals, Escalation & 3-Color Status Strip */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#03456D]">
              Quick Portals
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_PORTALS.map((p) => (
                <a
                  key={p.label}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#03456D] hover:text-[#03456D] transition-colors"
                >
                  {p.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-3.5">
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-[#03456D]" />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#03456D]">
                Channels &amp; Escalation
              </p>
            </div>
            <ul className="mt-2 space-y-1 text-xs text-slate-700">
              <li><strong>Quo:</strong> Clock-in/out, urgent calls &amp; texts</li>
              <li><strong>Client Gmail:</strong> All report submissions (never upload externally)</li>
              <li><strong>Google Meet:</strong> Live screen-share reviews</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#03456D]">
              3-Color Tracker Statuses
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-900">
                Yellow · Prelim / In Progress
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-semibold text-[#035D44]">
                Green · Completed &amp; Emailed
              </span>
              <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 font-semibold text-rose-800">
                Red · ISSUES / Blocker
              </span>
            </div>
          </div>
        </div>

        {/* Report Type Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-500 mr-1">Active Report:</span>
          {(Object.keys(REPORT_CONFIG) as ReportType[]).map((key) => {
            const active = reportType === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setReportType(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#03456D] text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#03456D] hover:text-[#03456D]'
                }`}
              >
                {REPORT_CONFIG[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Report 2-Column Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Prep Steps + Quick Checklist + Rx Format */}
        <div className="lg:col-span-7 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <p className="font-mono text-xs font-semibold text-[#03456D]">
                {cfg.label} · {cfg.subtitle}
              </p>
              <h3 className="mt-0.5 text-base font-semibold text-slate-950">
                Report Preparation Steps
              </h3>
            </div>
            <ol className="space-y-2.5 text-sm text-slate-700">
              {cfg.prepSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#03456D] tabular-nums">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-lg border border-slate-200 bg-[#F4F8FB] px-3.5 py-2.5 text-xs text-slate-700">
              <strong className="text-[#03456D]">Tracker Rule:</strong> {cfg.trackerRule}
            </div>
          </section>

          {/* Interactive Quick Checklist */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h3 className="text-base font-semibold text-slate-950">
                {cfg.label} Quick Checklist
              </h3>
              <span className="rounded-full border border-slate-200 bg-[#F4F8FB] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#035D44] tabular-nums">
                {doneCount}/{cfg.checklistItems.length} verified
              </span>
            </div>
            <div className="mt-2 divide-y divide-slate-100">
              {cfg.checklistItems.map((item, idx) => {
                const key = `${cfg.checklistPrefix}-${idx}`;
                const checked = Boolean(completedIds[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onToggleCheck(key)}
                    className="flex w-full items-start gap-3 py-2.5 text-left hover:bg-slate-50/70 rounded-md px-1 transition-colors"
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span
                      className={`text-xs leading-relaxed ${
                        checked ? 'text-slate-400 line-through' : 'text-slate-700'
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {cfg.showRxCard && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#03456D]" />
                <h3 className="text-sm font-semibold text-slate-950">
                  Quick Format: Diagnostic Prescription vs. Written Record Request
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Generally use an <strong>In-Report Prescription</strong> for diagnostic investigations (MRI, EMG/NCS, Echocardiogram, CPET, Labs) and a <strong>Written Request</strong> for historical medical records (a prescription may occasionally be used when appropriate).
              </p>
              <div className="rounded-lg border border-slate-200 bg-[#FAFBFD] p-3.5 font-mono text-xs text-slate-800 space-y-1">
                <p className="font-semibold text-[#03456D]">DIAGNOSTIC STUDY ORDER — Dr. Sameer Gupta, MD</p>
                <p>Applicant: [Name] · DOB: [MM/DD/YYYY] · Date: [MM/DD/YYYY]</p>
                <p>Orders: [Exact Test(s) Requested — e.g., 2D Echocardiogram; Lower Extremity EMG/NCS]</p>
              </div>
            </section>
          )}
        </div>

        {/* Right: 1-Click Copyable Email Templates */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#03456D]" />
              <h3 className="text-base font-semibold text-slate-950">
                Copyable {cfg.label} Templates
              </h3>
            </div>

            {templatesToShow.map((tpl) => {
              const fullText = tpl.subject ? `Subject: ${tpl.subject}\n\n${tpl.body}` : tpl.body;
              const isCopied = copiedKey === tpl.id;
              return (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-950">{tpl.label}</p>
                      <p className="text-[11px] text-slate-500">{tpl.platform}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(tpl.id, fullText)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#03456D] hover:border-[#03456D] transition-colors shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-[#035D44]" />
                          <span className="text-[#035D44]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  {tpl.subject && (
                    <p className="font-mono text-[11px] text-slate-700 bg-slate-50 rounded px-2 py-1 border border-slate-100">
                      Subject: {tpl.subject}
                    </p>
                  )}
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600 max-h-44 overflow-y-auto">
                    {tpl.body}
                  </pre>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Searchable Medical-Legal Glossary */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#03456D]">
            Quick Glossary
          </p>
          <h3 className="mt-0.5 text-base font-semibold text-slate-950">
            Medical-Legal Abbreviations
          </h3>
        </div>
        <GlossarySearchPanel />
      </section>
    </div>
  );
}
