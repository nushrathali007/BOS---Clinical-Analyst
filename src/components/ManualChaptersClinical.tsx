import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  CheckSquare,
  Eye,
  EyeOff,
  FileCheck2,
  FileWarning,
  Highlighter,
  Square,
  Table2,
} from 'lucide-react';
import {
  HIGHLIGHT_EXAMPLES,
  MOCK_SIBTF_TRACKER,
  MOCK_SUPPLEMENTAL_TRACKER,
  SIBTF_CHECKLIST_ITEMS,
} from '../data/manualData';

interface ChecklistProps {
  completedIds: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
}

export function ChapterSibtfSop({ completedIds, onToggleCheck }: ChecklistProps) {
  const [stage, setStage] = useState<'stage1' | 'stage2' | 'stage3'>('stage2');

  const doneCount = SIBTF_CHECKLIST_ITEMS.filter((_, i) => completedIds[`sibtf-${i}`]).length;

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 08 · Clinical SOPs · SOP 01 — Subsequent Injuries Benefits Trust Fund
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          SOP 01 — Preparing SIBTF Reports
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Complete stage-by-stage workflow mapped directly from Dr. Gupta’s receiving template through preliminary preparation and post-evaluation finalization, including EAMS verification and excluded template sections.
        </p>
      </div>

      {/* MANDATORY HIGHLIGHTED YELLOW WARNING BANNER — JULY 2026 LEGISLATIVE CHANGES */}
      <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-6 shadow-xs">
        <div className="flex items-start gap-3.5">
          <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
          <div className="space-y-3 text-sm text-amber-950">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                Important Update — SIBTF Legislative Changes (July 2026)
              </p>
              <h3 className="mt-1 text-lg font-semibold text-amber-950">
                New SIBTF Assignments Paused as of December 2026 — Qualification Criteria Require Review Before Resuming in 2027
              </h3>
            </div>
            <p className="leading-relaxed text-amber-900">
              The workflow documented below reflects our established procedures prior to the July 2026 California legislative changes. While new SIBTF case intake is paused, assignments may resume in 2027. <strong>The SIBTF qualification criteria and Initial SIBTF Summary process must be reviewed and revised</strong> once updated statutory guidelines and client instructions are confirmed.
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs font-medium text-amber-950 pt-1">
              <span>• Minimum disability thresholds (previously 35% unmodified)</span>
              <span>• Alternative qualification criteria &amp; opposite extremities</span>
              <span>• Supporting evidence required to establish eligibility</span>
              <span>• Initial SIBTF Summary questions (1–10)</span>
            </div>
            <p className="text-xs leading-relaxed text-amber-900 border-t border-amber-300/80 pt-3">
              <strong>What remains unchanged:</strong> Preliminary report structure, chronological medical record review, diagnosis-specific documentation, bold + underline highlighting, post-exam work restrictions, and report finalization workflow remain unchanged unless instructed otherwise by Dr. Gupta.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive 3-Stage Workflow Switcher */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Interactive 3-Stage SIBTF Report Lifecycle
          </h3>
          <div className="inline-flex items-center rounded-lg bg-slate-100 p-1">
            {[
              ['stage1', '1. Received Template'],
              ['stage2', '2. Preliminary Report'],
              ['stage3', '3. Post-Exam Finalization'],
            ].map(([id, label]) => (
              <button
                type="button"
                key={id}
                onClick={() => setStage(id as 'stage1' | 'stage2' | 'stage3')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  stage === id
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          {stage === 'stage1' && (
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                Stage 1 · Incoming Historian Template
              </p>
              <h4 className="text-lg font-semibold text-slate-950">
                What Arrives Already Completed by the Historian
              </h4>
              <p className="text-sm leading-relaxed text-slate-600">
                Everything up through the current diagnosis headings arrives pre-populated from the applicant intake and record review team. Do not overwrite accurate historian intake details; verify them against EAMS and the Review of Records.
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-slate-700 pt-1">
                {[
                  'Complaints secondary to the subsequent industrial injury',
                  'Complaints secondary to pre-existing injuries or conditions (e.g., 12+ categories)',
                  'History of subsequent industrial injury & occupational history',
                  'Past medical history, hospitalizations, surgeries & allergies',
                  'Medications, family history & social history',
                  'Activities of Daily Living (ADLs) & Review of Systems (ROS)',
                  'Review of Records (ROR) compiled from attorneys',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {stage === 'stage2' && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                  Stage 2 · Before Physician Appointment (Prelim Stops Here)
                </p>
                <h4 className="mt-1 text-lg font-semibold text-slate-950">
                  Preliminary Report Scope — Strictly Two Diagnosis Sections
                </h4>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <h5 className="text-sm font-semibold text-slate-950">
                    A. Diagnoses Associated with Subsequent Industrial Injury
                  </h5>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                    <li>• Copy complaints directly from the historian’s industrial complaints section.</li>
                    <li>• Normally leave unchanged in SIBTF unless specifically requested by counsel.</li>
                    <li>• If specifically requested: attach chronological supporting records and update the paragraph with documented evidence.</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F4F8FB] p-4">
                  <h5 className="text-sm font-semibold text-slate-950">
                    B. Diagnoses Associated with Pre-Existing Conditions
                  </h5>
                  <ol className="mt-2 space-y-1.5 text-sm text-slate-700 list-decimal list-inside">
                    <li>Copy each pre-existing complaint from the history section.</li>
                    <li>Search medical records for chronological supporting evidence.</li>
                    <li>Bold and underline clinically relevant findings (dates unhighlighted).</li>
                    <li>Update the diagnosis narrative using documented findings.</li>
                    <li>Request missing records if evidence is inadequate, or defer out-of-specialty issues (e.g., ophthalmology, mental health).</li>
                  </ol>
                </div>
              </div>
              <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-2.5">
                Hard Boundary: Do NOT draft Work Restrictions, Discussion, Causation, AMA Impairment, or Apportionment during the Preliminary stage.
              </p>
            </div>
          )}

          {stage === 'stage3' && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                  Stage 3 · After Dr. Gupta Evaluates the Applicant
                </p>
                <h4 className="mt-1 text-lg font-semibold text-slate-950">
                  Finalization Scope — Discussion Through Specialty Referral + Work Restrictions
                </h4>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <h5 className="text-sm font-semibold text-slate-950">Sections Completed Post-Exam</h5>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                    <li>• <strong>Condition-Specific Work Restrictions:</strong> Placed under each relevant diagnosis using definitive wording (“must” / “needs to”).</li>
                    <li>• <strong>Discussion &amp; Causation</strong></li>
                    <li>• <strong>Permanent and Stationary (P&amp;S / MMI)</strong></li>
                    <li>• <strong>AMA Impairment Rating &amp; Apportionment</strong></li>
                    <li>• <strong>Specialty Referral</strong> (final section to draft)</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-4">
                    <h5 className="text-xs font-semibold uppercase tracking-wide text-rose-800">
                      Sections to Exclude from Final Report
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-rose-900">
                      Conclusions · Summary of Work Restrictions per Condition · Pre-Existing Labor Disablement block after summary · Overlap vs. CVC · Modern Approach · Traditional Approach · Specific Cover Letter Answers.
                    </p>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
                    <h5 className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                      Sections to Preserve Verbatim
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">
                      <strong>Reasons for Opinion</strong> (retain original wording) · <strong>Review of Records</strong> (preserve original wording with matching bold + underline highlights).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Initial SIBTF Summary & EAMS / Cover Letter Verification */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Initial SIBTF Summary, EAMS &amp; Cover Letter Verification
          </h3>
          <a
            href="https://eams.dwc.ca.gov/WebEnhancement/RequesterInformationCaptureScreen.jsp"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#03456D] hover:underline"
          >
            Open CA EAMS Case Search Portal <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Scenario (Pre-July 2026 Reference — Verify Under New Rules)</th>
                <th className="px-5 py-3">Required Diver Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['Cover letter explicitly confirms 35% threshold', 'Answer the first 3 summary questions and attach Cover Letter screenshot under Question 2.'],
                ['Prior QME reports establish 35% unmodified disability', 'Answer the first 3 questions and cite supporting QME impairment ratings.'],
                ['35% threshold is unclear or unmet', 'Investigate alternative eligibility (e.g., opposite & corresponding extremities/eyes) and answer beyond Q1–Q3.'],
                ['Insufficient documentation to confirm', 'Flag missing documentation clearly for physician review.'],
              ].map(([sc, act]) => (
                <tr key={sc}>
                  <td className="px-5 py-3.5 font-medium text-slate-900">{sc}</td>
                  <td className="px-5 py-3.5 text-slate-600">{act}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* De-Identified Visual Placement Mockups */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
              De-Identified EAMS Verification Specimen
            </p>
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs space-y-2 text-slate-700">
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="font-semibold text-slate-900">CA DWC EAMS Public Search</span>
                <span className="text-[#035D44]">Fictional Sample</span>
              </div>
              <div className="grid grid-cols-2 gap-2 tabular-nums">
                <div><span className="text-slate-500">ADJ Number:</span> ADJ00000000</div>
                <div><span className="text-slate-500">Applicant:</span> [Applicant Sample A]</div>
                <div><span className="text-slate-500">DOI / CT:</span> 01/01/2018 – 06/15/2023</div>
                <div><span className="text-slate-500">Body Parts:</span> Spine, Internal</div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Look up by WCAB/ADJ number (or applicant name), cross-check exact DOI/CT period against the historian intake &amp; cover letter, flag discrepancies, and insert the clean screenshot into the report.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
              Cover Letter Screenshot Placement (Under Question 2)
            </p>
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs space-y-2 text-slate-700">
              <p className="font-semibold text-slate-900">Initial SIBTF Summary — Question 2:</p>
              <p className="italic text-slate-600">
                “Did the industrial injury rate to 35% disability without modification for age and occupation?”
              </p>
              <div className="rounded border border-dashed border-[#03456D]/50 bg-white p-3 text-slate-700">
                <span className="font-mono text-[11px] text-[#03456D] font-semibold">[INSERT CROPPED COVER LETTER EXCERPT HERE]</span>
                <p className="mt-1 text-slate-600">
                  “Applicant’s subsequent industrial injury settled/rated at ≥35% unmodified disability per prior orthopedic QME report...”
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              When counsel’s cover letter confirms qualification criteria, crop strictly the qualifying paragraph and insert directly beneath Question 2.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive SIBTF Completion QA Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">SIBTF Pre-Submission QA Checklist</h3>
          </div>
          <span className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">
            {doneCount}/{SIBTF_CHECKLIST_ITEMS.length} verified
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
          {SIBTF_CHECKLIST_ITEMS.map((item, idx) => {
            const key = `sibtf-${idx}`;
            const checked = !!completedIds[key];
            return (
              <button
                type="button"
                key={key}
                onClick={() => onToggleCheck(key)}
                className="flex items-start gap-2.5 rounded-lg p-2 text-left text-xs leading-relaxed transition-colors hover:bg-slate-50"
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
      </section>
    </div>
  );
}

export function ChapterHighlightingLab() {
  const [selectedId, setSelectedId] = useState(HIGHLIGHT_EXAMPLES[0].id);
  const [showHighlights, setShowHighlights] = useState(true);

  const example = HIGHLIGHT_EXAMPLES.find((e) => e.id === selectedId) ?? HIGHLIGHT_EXAMPLES[0];

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 09 · Clinical SOPs &amp; Labs · Supporting Evidence Formatting
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Interactive Medical Record Highlighting Lab
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Identical <strong><u>bold and underline</u></strong> highlighting rules apply in two locations: under each diagnosis’s <strong>Medical Records to Support</strong> section AND inside the <strong>Review of Records (ROR)</strong> at the end of the report.
        </p>
      </div>

      {/* Golden Rules Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['01. Bold + Underline Only Relevant Findings', 'Highlight objective labs/vitals, positive diagnostic studies, key symptoms, and medication/dosage changes.'],
          ['02. Leave Dates Unhighlighted', 'Keep entry dates (e.g., 05/12/2023) plain text so Dr. Gupta can scan chronology cleanly.'],
          ['03. Preserve Verbatim Wording', 'Never paraphrase or rewrite medical record quotes inside supporting excerpts or ROR.'],
          ['04. Mirror in Both Locations', 'Every highlight placed under Medical Records to Support must match its entry in Review of Records.'],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-[#03456D]">{title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
          </div>
        ))}
      </div>

      {/* Interactive Case Selector & Before/After Inspector */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {HIGHLIGHT_EXAMPLES.map((ex) => (
              <button
                type="button"
                key={ex.id}
                onClick={() => setSelectedId(ex.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  ex.id === example.id
                    ? 'bg-[#03456D] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {ex.specialty}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowHighlights((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            {showHighlights ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                View Raw Original Record
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal Bold + Underline Solution
              </>
            )}
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {example.specialty} · De-Identified Training Example
            </p>
            <h3 className="mt-1 text-lg font-semibold text-slate-950">{example.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{example.context}</p>
          </div>

          {/* Interactive Record Box */}
          <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03456D]">
                <Highlighter className="h-3.5 w-3.5" />
                {showHighlights
                  ? 'Correctly Formatted Supporting Record (Bold + Underline)'
                  : 'Original Unformatted Medical Record — Identify What to Highlight'}
              </span>
              <span className="text-xs text-slate-400">
                {showHighlights ? 'Solution Active' : 'Self-Check Mode'}
              </span>
            </div>
            <blockquote className="text-base leading-8 text-slate-800 font-serif">
              {example.segments.map((seg, i) =>
                seg.highlight && showHighlights ? (
                  <strong
                    key={i}
                    className="underline decoration-[#03456D] decoration-2 underline-offset-4 bg-amber-100/70 px-0.5 text-slate-950 font-semibold"
                  >
                    {seg.text}
                  </strong>
                ) : (
                  <span key={i}>{seg.text}</span>
                )
              )}
            </blockquote>
          </div>

          {/* Teaching Points & Common Mistake */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h4 className="text-sm font-semibold text-slate-950">Teaching Points</h4>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                {example.teachingPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5">
              <h4 className="text-sm font-semibold text-rose-950">Common Mistake to Avoid</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-rose-900">
                {example.commonMistake}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChapterExecutionDatabase() {
  const [trackerTab, setTrackerTab] = useState<'supplemental' | 'sibtf'>('supplemental');
  const [sourceFilter, setSourceFilter] = useState<'All' | 'Arrowhead' | 'PPMC' | 'OrganizeMed'>('All');

  const filteredSupp = MOCK_SUPPLEMENTAL_TRACKER.filter(
    (r) => sourceFilter === 'All' || r.source === sourceFilter
  );

  const filteredSibtf = MOCK_SIBTF_TRACKER.filter(
    (r) => sourceFilter === 'All' || r.stakeholder === sourceFilter
  );

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 10 · Clinical SOPs &amp; Labs · Execution, Tracking &amp; Roadmap
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Calendar SOP, Evaluation Database &amp; Pending SOPs
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Operational procedures for managing Dr. Gupta’s evaluation calendar, maintaining the private Google Sheets Evaluation Database, formatting in-report prescriptions, and tracking draft SOPs awaiting matched case files.
        </p>
      </div>

      {/* 10-Step Appointment & Calendar SOP */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          10-Step Applicant Appointment &amp; Calendar Management SOP
        </h3>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 text-sm text-slate-700">
            {[
              'Review weekly and monthly upcoming appointment schedules received from stakeholders.',
              'Cross-reference schedules directly inside Arrowhead, PPMC, and OrganizeMed portals.',
              'Inspect Dr. Gupta’s Google Calendar for existing evaluation blocks.',
              'Identify which appointments stakeholders have already added automatically.',
              'Add any missing applicant evaluations to Dr. Gupta’s Google Calendar.',
              'Verify carefully to prevent creating duplicate calendar entries.',
              'Confirm whether the historian intake, template, and Review of Records have arrived.',
              'Follow up immediately with the relevant stakeholder if records/history are outstanding.',
              'Prioritize preliminary report drafting in chronological order of upcoming exam dates.',
              'Monitor cancellations or reschedules and update Google Calendar promptly.',
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#03456D] mt-0.5 tabular-nums">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Interactive De-Identified Evaluation Database Preview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-5 w-5 text-[#03456D]" />
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                BOS Task Tracker — Evaluation Database (De-Identified Replica)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Maintained solely by the Diver in Google Sheets · Shared only with Dr. Gupta · Zero external stakeholder access
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setTrackerTab('supplemental');
                  setSourceFilter('All');
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  trackerTab === 'supplemental' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                }`}
              >
                Supplemental Tracker
              </button>
              <button
                type="button"
                onClick={() => {
                  setTrackerTab('sibtf');
                  setSourceFilter('All');
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  trackerTab === 'sibtf' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                }`}
              >
                SIBTF Tracker
              </button>
            </div>

            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              {(['All', 'Arrowhead', 'PPMC', 'OrganizeMed'] as const).map((src) => (
                <button
                  type="button"
                  key={src}
                  onClick={() => setSourceFilter(src)}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                    sourceFilter === src ? 'bg-[#03456D] text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {src}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          {trackerTab === 'supplemental' ? (
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Serial #</th>
                  <th className="px-4 py-3">Applicant (Fictional)</th>
                  <th className="px-4 py-3">Due Date</th>
                  <th className="px-4 py-3">Completed</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Event ID</th>
                  <th className="px-4 py-3">Folder Ref</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {filteredSupp.map((row) => (
                  <tr key={row.serial}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#03456D]">{row.serial}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.applicant}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">{row.dueDate}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{row.completedDate}</td>
                    <td className={`px-4 py-3 font-medium ${row.status.includes('Sent') ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {row.status}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{row.source}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.eventId}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.folderRef}</td>
                  </tr>
                ))}
                {!filteredSupp.length && (
                  <tr>
                    <td colSpan={8} className="px-4 py-6 text-center text-sm text-slate-500">
                      No Supplemental cases for {sourceFilter} (OrganizeMed handles primarily SIBTF cases).
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Serial #</th>
                  <th className="px-4 py-3">Stakeholder</th>
                  <th className="px-4 py-3">Applicant (Fictional)</th>
                  <th className="px-4 py-3">Completed Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {filteredSibtf.map((row) => (
                  <tr key={row.serial}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#03456D]">{row.serial}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.stakeholder}</td>
                    <td className="px-4 py-3 text-slate-700">{row.applicant}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{row.completedDate}</td>
                    <td className={`px-4 py-3 font-medium ${row.status.includes('Paused') ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {row.status}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* De-Identified In-Report Prescription Specimen */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-semibold text-slate-950">
            In-Report Diagnostic Prescription Specimen
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Embedded directly within the medical-legal report when requesting diagnostic investigations. Uses fictional data below.
          </p>
          <div className="mt-4 rounded-lg border border-slate-300 bg-[#FAFBFD] p-5 font-mono text-xs space-y-2.5 text-slate-800">
            <p className="text-center font-semibold text-slate-950 border-b border-slate-200 pb-2">
              DIAGNOSTIC STUDY ORDER — MEDICAL-LEGAL EVALUATION
            </p>
            <div className="grid grid-cols-2 gap-2 tabular-nums">
              <div><span className="text-slate-500">Patient:</span> [Applicant Sample B]</div>
              <div><span className="text-slate-500">DOB:</span> 04/15/1974 (Fictional)</div>
            </div>
            <div><span className="text-slate-500">Diagnosis:</span> Hypertensive Cardiovascular Disease; Suspected Diabetic Peripheral Neuropathy</div>
            <div><span className="text-slate-500">Requested Tests:</span> Transthoracic Echocardiogram (2D/Doppler); Lower Extremity EMG / Nerve Conduction Study; HbA1c</div>
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="italic text-slate-500">[Physician Signature Block — Dr. Sameer Gupta, MD]</span>
              <span className="text-slate-500">Date: [Exam Date]</span>
            </div>
          </div>
        </div>

        {/* Transparent Working Draft Roadmap */}
        <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
          <div className="flex items-center gap-2">
            <FileWarning className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">
              Pending Sections — Awaiting Confirmation &amp; Matched Examples
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Per manual governance rules, no unverified workflow is presented as final. The following sections remain marked as working drafts until matched applicant examples and remaining operational answers are finalized:
          </p>
          <ul className="mt-3.5 space-y-2 text-sm text-slate-700">
            <li>• <strong>SOP 02 — QME / AME Prelims &amp; Finalization:</strong> Pending matched template → prelim → signed final comparison.</li>
            <li>• <strong>SOP 03 — Supplemental Reports:</strong> Pending matched cover letter → prior signed report → new ROR → finalized supplemental set.</li>
            <li>• <strong>Local Folder &amp; Naming Conventions:</strong> Pending confirmation of laptop directory tree &amp; tracker color legend (green/yellow).</li>
            <li>• <strong>Observed Opportunities &amp; QME Tracking:</strong> Pending confirmation of QME tracking workflow and daily opening routine.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
