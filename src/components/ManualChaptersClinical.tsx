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
  FolderKanban,
  Highlighter,
  Square,
  Table2,
} from 'lucide-react';
import {
  CASE_TRACKER_URL,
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

export function ChapterExecutionHighlighting() {
  const [selectedId, setSelectedId] = useState(HIGHLIGHT_EXAMPLES[0].id);
  const [showHighlights, setShowHighlights] = useState(true);
  const [trackerTab, setTrackerTab] = useState<'supplemental' | 'sibtf'>('supplemental');
  const [sourceFilter, setSourceFilter] = useState<'All' | 'Arrowhead' | 'PPMC' | 'OrganizeMed'>('All');

  const example = HIGHLIGHT_EXAMPLES.find((e) => e.id === selectedId) ?? HIGHLIGHT_EXAMPLES[0];
  const filteredSupp = MOCK_SUPPLEMENTAL_TRACKER.filter(
    (r) => sourceFilter === 'All' || r.source === sourceFilter
  );
  const filteredSibtf = MOCK_SIBTF_TRACKER.filter(
    (r) => sourceFilter === 'All' || r.stakeholder === sourceFilter
  );

  const rowTint = (color: 'green' | 'yellow' | 'red') => {
    if (color === 'red') return 'bg-rose-50/90';
    if (color === 'yellow') return 'bg-amber-50/60';
    return '';
  };

  const statusTextClass = (color: 'green' | 'yellow' | 'red') => {
    if (color === 'red') return 'font-semibold text-rose-700';
    if (color === 'yellow') return 'font-semibold text-amber-800';
    return 'font-semibold text-emerald-700';
  };

  return (
    <div className="space-y-12">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 12 · Clinical Labs &amp; Execution · Highlighting, 3-Color Tracker, Folders &amp; Calendar
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Highlighting Lab, Case Tracker, Folders &amp; Calendar SOP
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Practice Dr. Gupta’s bold + underline clinical record formatting, apply the confirmed 3-color status system (Green / Yellow / Red ISSUES), organize sequential local folders, and cross-check evaluation schedules.
        </p>
      </div>

      {/* SECTION A: INTERACTIVE MEDICAL RECORD HIGHLIGHTING LAB */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Highlighter className="h-5 w-5 text-[#03456D]" />
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            1. Interactive Medical Record Highlighting Lab
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['01. Bold + Underline Relevant Findings', 'Highlight objective readings, positive diagnostics, key symptoms, and medication changes.'],
            ['02. Leave Dates Unhighlighted', 'Keep entry dates plain text for clean chronological scanning.'],
            ['03. Preserve Verbatim Wording', 'Never paraphrase medical record quotes inside supporting excerpts or ROR.'],
            ['04. Mirror in Both Locations', 'Match highlights identically in Medical Records to Support AND Review of Records.'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-[#03456D]">{title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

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

          <div className="p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {example.specialty} · De-Identified Training Example
              </p>
              <h4 className="mt-1 text-lg font-semibold text-slate-950">{example.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{example.context}</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#03456D]">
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

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h5 className="text-sm font-semibold text-slate-950">Teaching Points</h5>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600">
                  {example.teachingPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5">
                <h5 className="text-sm font-semibold text-rose-950">Common Mistake to Avoid</h5>
                <p className="mt-2.5 text-xs leading-relaxed text-rose-900">
                  {example.commonMistake}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: CONFIRMED 3-COLOR STATUS SYSTEM & SEQUENTIAL LOCAL FOLDERS */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              2. Confirmed 3-Color Status System &amp; Sequential Folder Naming
            </h3>
          </div>
          <a
            href={CASE_TRACKER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#03456D] hover:underline"
          >
            Open Medical-Legal Case Tracker <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Green — Completed (Sent to Dr. Gupta)</p>
            <p className="mt-2 text-xs leading-relaxed text-emerald-950">
              Applied immediately once the report is emailed to Dr. Gupta—no need to wait for his external submission. Covers: <strong>Completed</strong> (Supplemental), <strong>Completed – Initial Evaluation</strong>, <strong>Completed – F/U</strong>, <strong>Completed – Deposition Prelim</strong>, and finalized SIBTF.
            </p>
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Yellow — Open / Awaiting Action</p>
            <p className="mt-2 text-xs leading-relaxed text-amber-950">
              Indicates ongoing Diver work: <strong>Completed – Prelim</strong> (awaiting applicant evaluation date), <strong>Pending</strong> (awaiting missing ROR, history, or transcript), or SIBTF <strong>Prelim / Completed with request for records</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-rose-300 bg-rose-50/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-800">Red — ISSUES (Critical Blocker)</p>
            <p className="mt-2 text-xs leading-relaxed text-rose-950">
              Highlight the <strong>entire tracker row red</strong> when an assignment cannot proceed (e.g., cover letter cites unprovided records or an opinion Dr. Gupta never expressed). Email stakeholder directly with a cover-letter screenshot to resolve.
            </p>
          </div>
        </div>

        {/* Sequential Local Folder Convention */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h4 className="text-sm font-semibold text-slate-950">
            Local Folder Naming &amp; macOS Tagging Convention (Oceans Laptop)
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Keep folder names short and searchable—<strong>never append “prelim”, “finalized”, or “supplemental” to folder names</strong>. Use sequential numbers (<code className="font-mono">2</code>, <code className="font-mono">3</code>, <code className="font-mono">4</code>) for repeat assignments on the same applicant, cross-referenced against assignment dates in the Case Tracker, and mirror the Green/Yellow tag in macOS Finder.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-4 font-mono text-xs">
            {[
              ['Applicant A', 'Initial QME', 'Green Tag'],
              ['Applicant A 2', '1st Supplemental', 'Green Tag'],
              ['Applicant A 3', 'Follow-Up Re-Eval', 'Yellow Tag (Prelim)'],
              ['Applicant B QME [Date]', 'Upcoming Initial', 'Yellow Tag'],
            ].map(([folder, desc, tag]) => (
              <div key={folder} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">{folder}</p>
                <p className="mt-0.5 text-slate-500 font-sans">{desc}</p>
                <p className={`mt-1 font-sans text-[11px] font-semibold ${tag.includes('Green') ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C: INTERACTIVE EVALUATION DATABASE REPLICA */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-5 w-5 text-[#03456D]" />
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                3. Evaluation Database Backup (De-Identified Replica)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Supplemental tab tracks Supplementals, QME/AME Initial &amp; F/U, and Deposition Prelims · Historical “Completed by V + N” status excluded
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
                Supplemental / QME / Depo Tab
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
                SIBTF Tab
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
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Applicant (Fictional)</th>
                  <th className="px-4 py-3">Due Date</th>
                  <th className="px-4 py-3">Completed</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Operational Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {filteredSupp.map((row) => (
                  <tr key={row.serial} className={rowTint(row.color)}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#03456D]">{row.serial}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.applicant}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">{row.dueDate}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{row.completedDate}</td>
                    <td className={`px-4 py-3 ${statusTextClass(row.color)}`}>{row.status}</td>
                    <td className="px-4 py-3 text-slate-700">{row.source}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{row.notes}</td>
                  </tr>
                ))}
                {!filteredSupp.length && (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-sm text-slate-500">
                      No Supplemental/QME entries for {sourceFilter} (OrganizeMed handles primarily SIBTF cases).
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Stakeholder</th>
                  <th className="px-4 py-3">Applicant (Fictional)</th>
                  <th className="px-4 py-3">Completed</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {filteredSibtf.map((row) => (
                  <tr key={row.serial} className={rowTint(row.color)}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#03456D]">{row.serial}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.stakeholder}</td>
                    <td className="px-4 py-3 text-slate-700">{row.applicant}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{row.completedDate}</td>
                    <td className={`px-4 py-3 ${statusTextClass(row.color)}`}>{row.status}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* SECTION D: 10-STEP CALENDAR SOP & REMAINING DRAFT ITEMS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-semibold text-slate-950">
            4. 10-Step Appointment &amp; Google Calendar SOP
          </h3>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
            {[
              'Review weekly & monthly schedules sent by Arrowhead, PPMC, and OrganizeMed.',
              'Cross-reference schedules directly inside each stakeholder portal.',
              'Check Dr. Gupta’s Google Calendar for appointments already added.',
              'Add any missing evaluations and verify zero duplicate entries.',
              'Verify arrival of historian intake, template, cover letters, and ROR.',
              'Send consolidated missing-record follow-ups before exam dates.',
              'Prioritize preliminary report preparation by upcoming appointment date.',
              'Update Google Calendar immediately on any cancellation or reschedule.',
              'Retain completed prelims intact until rescheduled exams occur.',
              'Never process cancellation billing — stakeholders bill Dr. Gupta directly.',
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-2">
                <span className="font-mono font-semibold text-[#03456D] tabular-nums">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
          <div className="flex items-center gap-2">
            <FileWarning className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">Remaining Pending Confirmations</h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            All Foundation, Operations, SIBTF, Deposition, Supplemental, Prescription, and complete 3-stage Initial &amp; Follow-Up QME/AME examples are now documented. Remaining items awaiting final sign-off:
          </p>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
            <li>• <strong>Consolidated QME/AME Clarifications:</strong> Finalizing general norms (ideal prelim lead time, exam-note handoff, literature discretion, administrative placeholder ownership).</li>
            <li>• <strong>Email Template Consolidation &amp; Cross-Report QA:</strong> Final review of standardized submission templates and unified independent QA procedures.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
