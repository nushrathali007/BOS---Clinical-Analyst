import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Mail,
  Stethoscope,
} from 'lucide-react';
import {
  type ChapterId,
  DEPO_CHECKLIST_ITEMS,
  PPMC_PORTAL_URL,
  QME_CHECKLIST_ITEMS,
} from '../data/manualData';
import { SopTimelineWorkspace, type SopTimelineNode } from './SopTimelineWorkspace';

interface ChecklistNavProps {
  completedIds: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onNavigate: (id: ChapterId) => void;
}

const SUPPLEMENTAL_STEPS = [
  'Save incoming packet into next sequential local folder (Yellow tag).',
  'Verify demographic & administrative headers.',
  'Read the entire cover letter and list every request/objection.',
  'Review all prior signed reports & depositions chronologically.',
  'Map previously expressed opinions and prior test requests.',
  'Inspect ROR AND raw medical records independently.',
  'Retrieve missing older reports from local archive / Arrowhead / PPMC.',
  'Spot new evidence, discrepancies, and outstanding studies.',
  'Select archetype (Comprehensive, Partial, or Direct Q&A).',
  'Embed cover letter screenshot cleanly in Discussion.',
  'Finalize every condition supported by objective evidence.',
  'Preserve preliminary/deferred status where evidence is incomplete.',
  'Insert written requests for missing historical/specialist records.',
  'Embed diagnostic Prescriptions for new or reiterated tests.',
  'Audit final draft against every cover letter question.',
  'Email Dr. Gupta with a concise point-wise clinical summary.',
  'Mark Case Tracker, backup Sheet & local folder Completed (Green).',
];

const DEPO_SECTIONS = [
  [
    '01. Case & Deposition Overview',
    '2-column table: Applicant, Employer, Occupation, Injury, WCAB/EAMS, Claim #, Evaluator, AA & DA Counsel, Depo Date/Time/Format, Latest Signed Report.',
  ],
  [
    '02. Point-Wise Case Summary',
    'Concise progression of reports, initial vs. current opinions, new objective evidence, history discrepancies, and explicitly WHY opinions changed.',
  ],
  [
    '03. Prior Attorney Questions Audit',
    'Table classifying every prior attorney question as Fully answered, Partially answered, Unanswered, or Deferred (verify sub-components carefully).',
  ],
  [
    '04. Report & Deposition Chronology',
    'Date | Document | Main Development table — always list original and amended supplementals separately to keep progression clear.',
  ],
  [
    '05. Report-by-Report Evolution',
    'Detailed breakdown of every prior report (Diagnoses → Future Care) & prior transcript, each ending with an “Important Development” takeaway.',
  ],
  [
    '06. Current Confirmed Opinion Matrix',
    'Consolidated table of Dr. Gupta’s latest position with exact Report + Page citations. Trace unchanged issues (e.g. MMI) back to the report that last explicitly addressed them.',
  ],
  [
    '07. Key Objective Medical Chronology',
    'Targeted timeline of disputed objective parameters (e.g., weight/BMI, BP readings, labs, cardiac or pulmonary tests) from pre-employment through post-employment.',
  ],
  [
    '08. TD & Work Status Summary',
    'Separates restrictions assigned by other specialists from Dr. Gupta’s internal medicine opinion. Note: being unemployed does not itself equal a medical restriction.',
  ],
  [
    '09. One-Page Quick-Reference Sheet',
    'Rapid retrieval card: latest signed report, current apportionment %, key pre-existing & industrial factors, MMI, impairment, pending tests, and key reports to keep open.',
  ],
] as const;

export function ChapterQmeAmeSop({ completedIds, onToggleCheck, onNavigate }: ChecklistNavProps) {
  const [matrixFilter, setMatrixFilter] = useState<'all' | 'diff' | 'status'>('all');
  const qmeQa = (start: number, end?: number) =>
    QME_CHECKLIST_ITEMS.slice(start, end).map((label, offset) => ({
      id: `qme-${start + offset}`,
      label,
    }));

  const nodes: SopTimelineNode[] = [
    {
      id: 'initial',
      eyebrow: '01. Initial',
      title: 'Initial QME / AME',
      subtitle: '3-stage workflow & two-pass ADLs',
      doText:
        'Update ADLs in two passes (preliminary + post-exam), explain every preliminary edit with Word comments, and delete all comments before finalization.',
      neverText:
        'Never leave negative ROS clutter or provisional Word comments in the finalized report, and never omit EAMS or cover letter screenshots.',
      qaItems: qmeQa(0, 5),
      renderContent: () => (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 1 · Stakeholder Package</p>
              <h4 className="mt-1.5 text-base font-semibold text-slate-950">Incoming Baseline</h4>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600">
                <li>• Raw medical records + hyperlinked PDF + editable Word ROR.</li>
                <li>• Demographic sheet, AA &amp; DA cover letters, QME panel letter, intake forms.</li>
                <li>• Historian-prepared template (HPI, MOI, occupation, PMH, meds, ADLs, ROS pre-populated; Current Diagnosis &amp; Work Restrictions blank).</li>
                <li>• Check historian notes flagging DOI, CT period, or ROR page-count discrepancies.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#B8D7E6] bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 2 · Preliminary Report (Yellow)</p>
              <h4 className="mt-1.5 text-base font-semibold text-slate-950">Before Applicant Exam</h4>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
                <li>• Embed EAMS screenshot + AA &amp; DA cover letter screenshots in intro.</li>
                <li>• <strong>Update ADLs</strong> supported by records &amp; add <strong>Word comments</strong> explaining each change + flagging the primary cover-letter diagnosis.</li>
                <li>• <strong>Remove negative ROS findings</strong> &amp; empty headings to declutter for Dr. Gupta.</li>
                <li>• Draft Current Diagnoses (keep provisional wording e.g. “Possible hypertension”), embed bold/underlined excerpts &amp; raw-record screenshots, and insert highlighted ROR.</li>
                <li>• Leave Physical Exam &amp; Opinion templates for post-exam; email concise “Changes I made” summary; mark <strong>Completed – Prelim (Yellow)</strong>.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
              <p className="font-mono text-xs font-semibold text-[#035D44]">Stage 3 · Post-Exam Finalization (Green)</p>
              <h4 className="mt-1.5 text-base font-semibold text-slate-950">After Dr. Gupta Sees Applicant</h4>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
                <li>• Update Present Complaints &amp; perform <strong>second-pass ADL update</strong> from exam notes.</li>
                <li>• Enter Physical Exam vitals (height, weight, BP, HR) &amp; system findings.</li>
                <li>• Refine diagnoses (updating provisional labels), add written historical record requests, and embed diagnostic <strong>Prescriptions</strong>.</li>
                <li>• Complete opinions (or appropriately defer MMI / impairment / apportionment / restrictions when tests are pending).</li>
                <li>• <strong>Delete all preliminary Word comments</strong> &amp; unused template wording; retain all embedded screenshots &amp; ROR; mark <strong>Completed – Initial Evaluation (Green)</strong>.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h4 className="text-sm font-semibold text-slate-950">Two-Pass ADL &amp; Supporting Evidence Discipline</h4>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
              ADLs are often updated twice: first at the <strong>Preliminary stage</strong> whenever raw records document functional difficulties the historian marked as “no difficulty” (always justified via Word comments), and again at <strong>Finalization</strong> based on Dr. Gupta’s evaluation notes. Supporting evidence combines verbatim bold+underlined excerpts with cropped raw-record screenshots (labs, imaging, medication lists) so Dr. Gupta can verify critical facts instantly.
            </p>
          </div>

          {/* Anonymized Initial QME Email Examples */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#B8D7E6] bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-[#B8D7E6] bg-[#F4F8FB] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#03456D]" />
                  <span className="font-mono text-xs font-semibold text-[#03456D]">
                    Initial QME Prelim Email Example
                  </span>
                </div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900 border border-amber-200">
                  Yellow · Prelim
                </span>
              </div>
              <div className="space-y-2.5 p-4 text-xs leading-relaxed text-slate-700">
                <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                  <div><span className="text-slate-500">To:</span> Dr. Sameer Gupta</div>
                  <div><span className="text-slate-500">Subject:</span> [Applicant Name] - QME - Prelim</div>
                </div>
                <p>Hi Dr. Gupta,</p>
                <p>Please find attached the preliminary QME report for <strong>[Applicant Name]</strong>.</p>
                <p className="font-semibold text-slate-900">Changes I made:</p>
                <ul className="space-y-1 pl-4 list-disc">
                  <li>Attached EAMS screenshot</li>
                  <li>Attached CL screenshot (AA &amp; DA cover letters)</li>
                  <li>Removed negative symptoms from review of systems</li>
                  <li>Added missing ADLs supported by medical records</li>
                  <li>Added comments on changes I made</li>
                  <li>
                    Found records to support following IM issues:
                    <ul className="mt-1 space-y-0.5 pl-4 list-[circle] text-slate-600">
                      <li>Hypertension (serial elevated BP readings &amp; antihypertensive Rx)</li>
                      <li>GERD / Esophagitis (GI consult notes &amp; PPI therapy)</li>
                      <li>Sleep Disturbance / Possible OSA (PCP notes &amp; daytime fatigue)</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F4F8FB] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#03456D]" />
                  <span className="font-mono text-xs font-semibold text-[#03456D]">
                    Pending Records Escalation Email
                  </span>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                  Pre-Exam
                </span>
              </div>
              <div className="space-y-2.5 p-4 text-xs leading-relaxed text-slate-700">
                <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                  <div><span className="text-slate-500">To:</span> [Stakeholder Coordinator(s) — Arrowhead / PPMC]</div>
                  <div><span className="text-slate-500">CC:</span> Dr. Sameer Gupta</div>
                  <div><span className="text-slate-500">Subject:</span> Pending Records for [Date] QME Appointments</div>
                </div>
                <p>Hi Team,</p>
                <p>
                  Following up on the upcoming <strong>[Date]</strong> QME appointments—we have not yet received the medical records / historian packet for the following scheduled examinees:
                </p>
                <ul className="space-y-1 pl-4 list-disc">
                  <li><strong>[Applicant Name 1]</strong> — Missing raw records, ROR &amp; cover letters</li>
                  <li><strong>[Applicant Name 2]</strong> — Missing DA records &amp; historian template</li>
                </ul>
                <p>
                  Please upload or share the packets at your earliest convenience so we can prepare Dr. Gupta’s preliminary reports prior to the evaluation date. Thank you!
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'followup',
      eyebrow: '02. Follow-Up',
      title: 'Follow-Up / Re-Eval',
      subtitle: 'Carry forward, audit & finalize',
      doText:
        'Carry forward all 7 prior clinical opinion sections into the prelim, distinguish new findings with Word comments, and incorporate the combined AA + DA ROR verbatim.',
      neverText:
        'Never copy prior P&S/MMI or apportionment blocks blindly without resolving internal contradictions before finalization.',
      qaItems: qmeQa(5, 10),
      renderContent: () => (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 1 · Prior Reports &amp; Intake</p>
              <h4 className="mt-1.5 text-base font-semibold text-slate-950">Historical &amp; Interval Baseline</h4>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600">
                <li>• Review all prior medical-legal reports &amp; deposition transcripts chronologically.</li>
                <li>• Identify Dr. Gupta’s latest confirmed opinions across all 7 clinical opinion sections.</li>
                <li>• Review current cover letters, interval history, updated PMH, and newly supplied AA + DA records.</li>
                <li>• Flag any internal contradictions carried in prior reports before drafting.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#B8D7E6] bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 2 · Follow-Up Prelim (Yellow)</p>
              <h4 className="mt-1.5 text-base font-semibold text-slate-950">Carry Forward &amp; Audit</h4>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
                <li>• Carry forward Current Diagnosis, Causation, P&amp;S, Impairment, Apportionment, Work Restrictions &amp; Future Care from latest prior report.</li>
                <li>• Attach EAMS + current cover letter screenshots and add newly received evidence &amp; additional internal medicine conditions.</li>
                <li>• Use <strong>Word comments</strong> to distinguish newly added records/conditions from carried-forward opinions.</li>
                <li>• Email concise “Changes I made” summary; mark <strong>Completed – Prelim (Yellow)</strong>.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
              <p className="font-mono text-xs font-semibold text-[#035D44]">Stage 3 · Post-Exam Finalization (Green)</p>
              <h4 className="mt-1.5 text-base font-semibold text-slate-950">Resolve, Update &amp; Finalize</h4>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
                <li>• Update Current Diagnosis with exam findings, new records, contributing factors, and clarify any unevaluated conditions.</li>
                <li>• Resolve any carried-forward P&amp;S/MMI wording contradictions; establish MMI as of re-evaluation date when instructed.</li>
                <li>• Update AMA Guides Impairment (exam + objective evidence + treatment history + table/class/WPI); review prior Apportionment % before updating reasoning.</li>
                <li>• Clarify internal-medicine Work Restrictions (deferring unrelated specialties) &amp; update Future Medical Care.</li>
                <li>• Incorporate complete <strong>combined AA + DA ROR</strong> verbatim, remove all Word comments, send one consolidated email, and mark <strong>Completed – F/U (Green)</strong>.</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#B8D7E6] bg-[#EAF4F8] p-5 flex items-start gap-3">
              <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#03456D]" />
              <div className="text-xs leading-relaxed text-slate-800">
                <p className="text-sm font-semibold text-[#03456D]">
                  Supporting Published Medical Literature
                </p>
                <p className="mt-1.5">
                  Where appropriate, incorporate relevant peer-reviewed published medical literature (e.g., via PubMed) to substantiate clinical reasoning in the finalized report. Ensure each reference directly supports the clinical statement being made, cite it accurately, and include it in your single consolidated submission email.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-700">
              <p className="text-sm font-semibold text-slate-950">
                Combined AA + DA ROR &amp; Consistency Verification
              </p>
              <ul className="mt-2 space-y-1.5">
                <li>• <strong>Combined ROR Integrity:</strong> Incorporate both Applicant Attorney and Defense Attorney ROR tables completely, preserving original table cell wording verbatim.</li>
                <li>• <strong>Carried-Forward Audit:</strong> Never copy prior P&amp;S/MMI or apportionment blocks blindly—resolve any conflicting wording (e.g., “YES” header vs. “not MMI” body) cleanly at finalization.</li>
              </ul>
            </div>
          </div>

          {/* Anonymized Follow-Up Prelim & QME Completed Email Examples */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#B8D7E6] bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-[#B8D7E6] bg-[#F4F8FB] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#03456D]" />
                  <span className="font-mono text-xs font-semibold text-[#03456D]">
                    Follow-Up QME Prelim Email Example
                  </span>
                </div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900 border border-amber-200">
                  Yellow · Prelim
                </span>
              </div>
              <div className="space-y-2.5 p-4 text-xs leading-relaxed text-slate-700">
                <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                  <div><span className="text-slate-500">To:</span> Dr. Sameer Gupta</div>
                  <div><span className="text-slate-500">Subject:</span> [Applicant Name] - F/U QME - Prelim</div>
                </div>
                <p>Hi Dr. Gupta,</p>
                <p>Please find attached the preliminary Follow-Up QME report for <strong>[Applicant Name]</strong>.</p>
                <p className="font-semibold text-slate-900">Changes I made:</p>
                <ul className="space-y-1 pl-4 list-disc">
                  <li>Carried forward all 7 opinion sections (Current Diagnosis, Causation, P&amp;S, Impairment, Apportionment, Work Restrictions &amp; FMT) from prior report dated [Prior Date]</li>
                  <li>Only AA records have ROR / No DA ROR—attached key DA findings directly from raw records</li>
                  <li>EAMS website down at time of prelim—noted as placeholder to attach prior to finalization</li>
                  <li>Flagged newly discovered IM conditions (e.g., Prediabetes / Elevated A1c, Hyperlipidemia) via Word comments</li>
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-emerald-200 bg-emerald-50/60 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#035D44]" />
                  <span className="font-mono text-xs font-semibold text-[#035D44]">
                    QME Completed Email Example
                  </span>
                </div>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-[#035D44] border border-emerald-200">
                  Green · Final
                </span>
              </div>
              <div className="space-y-2.5 p-4 text-xs leading-relaxed text-slate-700">
                <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                  <div><span className="text-slate-500">To:</span> Dr. Sameer Gupta</div>
                  <div><span className="text-slate-500">Subject:</span> [Applicant Name] - F/U QME - Completed</div>
                </div>
                <p>Hi Dr. Gupta,</p>
                <p>Please find attached the finalized Follow-Up QME report for <strong>[Applicant Name]</strong>. Summary of updates:</p>
                <ul className="space-y-1 pl-4 list-disc">
                  <li><strong>Updated Current Diagnosis:</strong> Confirmed HTN, GERD &amp; newly documented OSA from interval records/exam</li>
                  <li><strong>Updated Causation:</strong> Supported industrial aggravation with peer-reviewed PubMed literature citations</li>
                  <li><strong>Updated P&amp;S:</strong> Established MMI date matching re-evaluation exam date ([Exam Date])</li>
                  <li><strong>Updated Impairment Ratings:</strong> Assigned AMA Guides 5th Ed. % WPI per condition (e.g., HTN 10% WPI, Upper GI 5% WPI)</li>
                  <li><strong>Updated Apportionment:</strong> 70% industrial / 30% nonindustrial (pre-existing metabolic &amp; familial factors)</li>
                  <li><strong>Updated Work Restrictions:</strong> Internal medicine restrictions clarified; orthopedic restrictions deferred</li>
                  <li><strong>Updated Future Medical Treatment:</strong> Ongoing PCP/cardiology follow-up, antihypertensives, PPI &amp; CPAP supplies</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'matrix',
      eyebrow: '03. Compare',
      title: 'Initial vs. F/U Matrix',
      subtitle: 'Consolidated comparison & status',
      doText:
        'Use this side-by-side matrix to verify tracker status labels and required carry-forward steps before emailing Dr. Gupta.',
      neverText:
        'Never mark a preliminary report Green or send fragmented follow-up emails—consolidate finalization changes into one email.',
      qaItems: qmeQa(10),
      renderContent: () => {
        const matrixRows: Array<{
          step: string;
          init: string;
          fu: string;
          cat: 'same' | 'diff' | 'status';
          tagLabel: string;
          tagClass: string;
        }> = [
          { step: 'Review cover letters', init: 'Required', fu: 'Required', cat: 'same', tagLabel: 'Same', tagClass: 'bg-slate-100 text-slate-600' },
          { step: 'Review previous evaluator reports', init: 'Where available', fu: 'Essential (chronological review)', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Review raw records & ROR', init: 'Required', fu: 'Required (incl. combined AA + DA ROR)', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Review historian-provided history', init: 'Required', fu: 'Required', cat: 'same', tagLabel: 'Same', tagClass: 'bg-slate-100 text-slate-600' },
          { step: 'Review interval history', init: 'Where applicable', fu: 'Required', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Update ADLs & clean up negative ROS', init: 'As applicable (2-pass ADLs)', fu: 'As applicable', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Prepare Current Diagnosis', init: 'Develop from available evidence', fu: 'Carry forward and update', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Previous medical-legal opinions (7 sections)', init: 'Generally unavailable (leave templates)', fu: 'Carry forward into preliminary & audit', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Supporting screenshots & published literature', init: 'As applicable / where relevant', fu: 'As applicable / where relevant', cat: 'same', tagLabel: 'Same', tagClass: 'bg-slate-100 text-slate-600' },
          { step: 'Post-appointment finalization', init: 'Based on evaluation findings', fu: 'Based on evaluation + previous opinions', cat: 'diff', tagLabel: 'Differs', tagClass: 'bg-amber-50 text-amber-800 border border-amber-200' },
          { step: 'Preliminary tracker status', init: 'Completed – Prelim (Yellow)', fu: 'Completed – Prelim (Yellow)', cat: 'status', tagLabel: 'Yellow · Prelim', tagClass: 'bg-amber-50 text-amber-900 border border-amber-300' },
          { step: 'Final tracker status', init: 'Completed – Initial Evaluation (Green)', fu: 'Completed – F/U (Green)', cat: 'status', tagLabel: 'Green · Final', tagClass: 'bg-emerald-50 text-[#035D44] border border-emerald-200' },
        ];
        const filteredRows = matrixRows.filter((r) => matrixFilter === 'all' || r.cat === matrixFilter);

        return (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Filter matrix:</span>
              {[
                ['all', `All Steps (${matrixRows.length})`],
                ['diff', `Only Differences (${matrixRows.filter((r) => r.cat === 'diff').length})`],
                ['status', `Tracker Statuses (${matrixRows.filter((r) => r.cat === 'status').length})`],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMatrixFilter(id as 'all' | 'diff' | 'status')}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    matrixFilter === id
                      ? 'border-[#03456D] bg-[#03456D] text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-[#03456D] hover:text-[#03456D]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              Showing {filteredRows.length} of {matrixRows.length} steps
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-[#F4F8FB] text-xs font-semibold text-[#03456D]">
                <tr>
                  <th className="px-4 py-3">Workflow Step</th>
                  <th className="px-4 py-3">Initial QME / AME</th>
                  <th className="px-4 py-3">Follow-Up (Re-Evaluation)</th>
                  <th className="px-4 py-3 text-right">Tag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr
                    key={row.step}
                    className={`transition-colors hover:bg-slate-50/80 ${
                      row.cat === 'diff' ? 'bg-[#F4F8FB]/40' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-medium text-slate-900">{row.step}</td>
                    <td className="px-4 py-3 text-slate-600">{row.init}</td>
                    <td className="px-4 py-3 text-slate-800">{row.fu}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${row.tagClass}`}>
                        {row.tagLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Chapter 09 · Clinical SOPs · SOP 02 — Combined QME &amp; AME Evaluation Workflow
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
              SOP 02 — QME &amp; AME Evaluations (Initial &amp; Follow-Up)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('communication-templates')}
            className="text-xs font-medium text-[#03456D] hover:underline whitespace-nowrap"
          >
            Open Copyable QME Emails →
          </button>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          QME and AME evaluations follow an identical 3-stage operational structure. Step through <strong>Initial</strong>, <strong>Follow-Up (Re-Evaluation)</strong>, and the <strong>Consolidated Comparison Matrix</strong> with stage-bound QA checks below.
        </p>
      </div>

      <SopTimelineWorkspace
        nodes={nodes}
        completedIds={completedIds}
        onToggleCheck={onToggleCheck}
      />
    </div>
  );
}

export function ChapterSupplementalSop({ onNavigate }: { onNavigate: (id: ChapterId) => void }) {
  const [archetype, setArchetype] = useState<'comprehensive' | 'partial' | 'direct'>('comprehensive');
  const [suppEmailTab, setSuppEmailTab] = useState<'comprehensive' | 'partial' | 'direct'>('comprehensive');

  const renderStepList = (startIdx: number, endIdx: number) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs leading-relaxed text-slate-700">
        {SUPPLEMENTAL_STEPS.slice(startIdx, endIdx).map((step, offset) => {
          const stepNumber = startIdx + offset + 1;
          return (
            <li
              key={step}
              className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-3"
            >
              <span className="font-mono font-semibold text-[#03456D] tabular-nums">
                {String(stepNumber).padStart(2, '0')}.
              </span>
              <span>{step}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );

  const nodes: SopTimelineNode[] = [
    {
      id: 'archetypes',
      eyebrow: '01. Triage',
      title: 'Report Archetypes & Rules',
      subtitle: 'Format discretion, raw audit & Rx rules',
      doText:
        'Select the archetype strictly from the cover letter, inspect raw medical records independently, and generally use formatted Prescriptions for diagnostic investigations.',
      neverText:
        'Never rely solely on the prepared ROR without checking the raw scanned PDF, and never leave missing records or tests unexplained in the report.',
      renderContent: () => (
        <div className="space-y-5">
          {/* 3 Established Supplemental Archetypes */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="text-base font-semibold tracking-tight text-slate-950">
                Three Supplemental Archetypes (Diver Format Discretion)
              </h4>
              <div className="inline-flex flex-wrap items-center rounded-lg bg-slate-200/70 p-1">
                {[
                  ['comprehensive', '1. Comprehensive Finalization'],
                  ['partial', '2. Partial Finalization'],
                  ['direct', '3. Direct Attorney Q&A'],
                ].map(([id, label]) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => setArchetype(id as 'comprehensive' | 'partial' | 'direct')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      archetype === id ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              {archetype === 'comprehensive' && (
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#03456D]">Archetype 1 · Full Update Following Diagnostic Testing</p>
                  <h5 className="text-base font-semibold text-slate-950">Comprehensive Finalization Supplemental</h5>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    Used when requested diagnostic tests arrive and the cover letter asks for final medical determinations. Use the previous signed report as the structural baseline: embed the cover letter screenshot under Discussion, update Current Diagnosis with new objective findings, confirm or refine Causation, establish MMI/P&amp;S, assign condition-specific AMA Guides impairment ratings, address conditional/presumption apportionment (deferring legal applicability to the trier of fact), and detail Work Restrictions and Future Medical Treatment.
                  </p>
                </div>
              )}

              {archetype === 'partial' && (
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#03456D]">Archetype 2 · Selective Finalization + Reiterated Requests</p>
                  <h5 className="text-base font-semibold text-slate-950">Partial Finalization with Outstanding Records / Studies</h5>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    Audit every previously requested investigation against newly supplied records. An applicant can reach MMI and receive impairment ratings for well-documented conditions while other systems remain preliminary or deferred pending outstanding studies (e.g., sleep study, extended cardiac monitor, historical clinic records). Reiterate missing diagnostic tests with embedded <strong>Prescriptions</strong> and reiterate missing historical records in written paragraphs—explaining exactly which opinion depends on each item.
                  </p>
                </div>
              )}

              {archetype === 'direct' && (
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#03456D]">Archetype 3 · Focused Rebuttal &amp; Clarification</p>
                  <h5 className="text-base font-semibold text-slate-950">Attorney-Directed Direct-Response Supplemental</h5>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    When counsel challenges prior opinions or poses numbered clarification questions, <strong>do not reproduce the entire previous report</strong>. Structure directly around the cover letter: embed the cover letter screenshot, address each challenged condition individually (using structured lab comparison tables when clearer than prose), objectively document any history-vs-record discrepancies without speculating about intent, reproduce each attorney question verbatim in original numbering with its answer directly beneath, and place grouped diagnostic prescriptions at the end.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Critical Field Rules: Raw Records + Stakeholder Baselines */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-5">
              <h4 className="text-sm font-semibold text-amber-950">Mandatory Independent Raw-Record &amp; Chronology Audit</h4>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-amber-900">
                <li>• <strong>Never rely solely on the prepared ROR:</strong> Pivotal test results (such as a normal colonoscopy or specific pathology nuances) can be omitted from the ROR summary while appearing inside the raw scanned PDF.</li>
                <li>• <strong>Verify cover letter timelines independently:</strong> Attorneys may cite a later visit as the “earliest” complaint when earlier employment-period records prove otherwise.</li>
                <li>• <strong>Attribute findings precisely:</strong> Distinguish visual endoscopy findings from microscopic biopsy pathology.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h4 className="text-sm font-semibold text-slate-950">Stakeholder Templates &amp; Archive Retrieval</h4>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600">
                <li>• <strong>Arrowhead:</strong> Generally supplies a prepared supplemental template with ROR.</li>
                <li>• <strong>PPMC:</strong> Does not supply a pre-built template — use the prior report as baseline or work from the blank supplemental template.</li>
                <li>• <strong>Missing Older Reports:</strong> Check local sequential folders first, then retrieve archived reports directly from <a href="https://arrowheadeval.sharefile.com/" target="_blank" rel="noreferrer" className="text-[#03456D] underline">Arrowhead ShareFile</a> or <a href={PPMC_PORTAL_URL} target="_blank" rel="noreferrer" className="text-[#03456D] underline">PPMC Files</a>.</li>
                <li>• <strong>Tracker Status on Send:</strong> Mark <strong>Completed (Green)</strong> immediately upon emailing Dr. Gupta—even when future tests/records are requested inside the report.</li>
              </ul>
            </div>
          </div>

          {/* Prescriptions vs Written Record Requests Matrix */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#03456D]" />
              <h4 className="text-base font-semibold tracking-tight text-slate-950">
                General Practice: Prescriptions (Typically Investigations) vs. Written Record Requests
              </h4>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Request Type</th>
                      <th className="px-4 py-3">Prescription?</th>
                      <th className="px-4 py-3">Required Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-900">New diagnostic investigation</td>
                      <td className="px-4 py-3 font-semibold text-[#035D44]">Yes</td>
                      <td className="px-4 py-3 text-slate-600">Embed formatted prescription inside the report</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-900">Reiterated prior investigation</td>
                      <td className="px-4 py-3 font-semibold text-[#035D44]">Yes</td>
                      <td className="px-4 py-3 text-slate-600">Reiterate in text AND attach a prescription</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-900">Historical / specialist medical records</td>
                      <td className="px-4 py-3 font-semibold text-amber-800">Typically Written (Rx optional)</td>
                      <td className="px-4 py-3 text-slate-600">Usually a written request at end of Current Diagnosis / Apportionment; may occasionally be placed on a prescription when appropriate</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-900">Testing facility / scheduling</td>
                      <td className="px-4 py-3 text-slate-500">N/A</td>
                      <td className="px-4 py-3 text-slate-600">Handled by stakeholders; Diver only embeds the prescription</td>
                    </tr>
                  </tbody>
                </table>
                <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
                  No separate email to the stakeholder is needed for records/tests requested inside the supplemental report (only email directly if a missing prerequisite blocks you from drafting the supplemental itself).
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#03456D]">
                  In-Report Prescription Specimen (Fictional)
                </p>
                <div className="mt-3 rounded-lg border border-slate-300 bg-[#FAFBFD] p-4 font-mono text-xs space-y-2 text-slate-800">
                  <p className="text-center font-semibold text-slate-950 border-b border-slate-200 pb-1.5">
                    DIAGNOSTIC STUDY ORDER
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 tabular-nums">
                    <div><span className="text-slate-500">Applicant:</span> [Sample Name]</div>
                    <div><span className="text-slate-500">DOB:</span> 04/15/1974</div>
                  </div>
                  <div><span className="text-slate-500">Diagnosis:</span> Hypertensive CVD; Suspected Neuropathy</div>
                  <div><span className="text-slate-500">Requested Tests:</span> 2D Echocardiogram; 21-Day Ambulatory Cardiac Monitor w/ Cardiology Read; Lower Extremity EMG/NCS</div>
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px]">
                    <span className="italic text-slate-500">[Dr. Sameer Gupta, MD Signature]</span>
                    <span className="text-slate-500">Date: [Date]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'audit',
      eyebrow: '02. Audit',
      title: 'Intake & Record Audit',
      subtitle: 'Universal workflow steps 01–08',
      doText:
        'Cross-check every prior signed report, deposition transcript, and raw PDF before choosing your supplemental format.',
      neverText:
        'Never start drafting before verifying whether older archived reports are missing from the incoming packet.',
      renderContent: () => renderStepList(0, 8),
    },
    {
      id: 'drafting',
      eyebrow: '03. Drafting',
      title: 'Drafting & Finalization',
      subtitle: 'Universal workflow steps 09–14',
      doText:
        'Finalize every condition supported by objective evidence while keeping incomplete systems cleanly deferred with written requests or Prescriptions.',
      neverText:
        'Never omit the embedded cover letter screenshot in Discussion or leave requested investigations/records unaddressed.',
      renderContent: () => renderStepList(8, 14),
    },
    {
      id: 'submission',
      eyebrow: '04. Submit',
      title: 'Submission & Delivery',
      subtitle: 'Universal workflow steps 15–17',
      doText:
        'Audit the final draft against every cover letter question, email Dr. Gupta a concise point-wise summary, and mark the tracker Completed (Green).',
      neverText:
        'Never leave the Case Tracker or local folder Yellow after emailing a completed supplemental—even if future tests are requested inside the report.',
      renderContent: () => (
        <div className="space-y-4">
          {renderStepList(14, 17)}

          {/* Compact 3-Tab Oceans Switcher: Anonymized Supplemental Completed Email Examples */}
          <div className="overflow-hidden rounded-xl border border-[#B8D7E6] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B8D7E6] bg-[#F4F8FB] px-4 py-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#03456D]" />
                <span className="font-mono text-xs font-semibold text-[#03456D]">
                  Supplemental Completed Email Examples (Anonymized)
                </span>
              </div>
              <div className="inline-flex flex-wrap items-center rounded-lg bg-white/90 p-0.5 border border-slate-200">
                {[
                  ['comprehensive', 'Comprehensive'],
                  ['partial', 'Partial / Mixed MMI'],
                  ['direct', 'Direct Q&A'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSuppEmailTab(id as 'comprehensive' | 'partial' | 'direct')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      suppEmailTab === id
                        ? 'bg-[#03456D] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#03456D]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 text-xs leading-relaxed text-slate-700">
              {suppEmailTab === 'comprehensive' && (
                <div className="space-y-2.5">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                    <div><span className="text-slate-500">To:</span> Dr. Sameer Gupta</div>
                    <div><span className="text-slate-500">Subject:</span> [Applicant Name] - Supplemental Report - Completed</div>
                  </div>
                  <p>Hi Dr. Gupta, please find attached the completed Supplemental Report for <strong>[Applicant Name]</strong>:</p>
                  <ul className="space-y-1 pl-4 list-disc">
                    <li><strong>HTN / Renal (MMI):</strong> Reached MMI; assigned AMA Guides Class 4 renal impairment at <strong>80% WPI</strong> based on updated nephrology labs and dialysis records.</li>
                    <li><strong>Respiratory (Deferred):</strong> Remains deferred / not MMI pending requested <strong>PFT, DLCO, and methacholine challenge</strong> (Prescriptions reiterated and embedded).</li>
                    <li><strong>Work Restrictions &amp; FMT:</strong> Updated internal medicine work restrictions and comprehensive future medical treatment (nephrology/cardiology follow-up, medications, labs).</li>
                    <li><strong>Reiterated Outstanding Records:</strong> Written request included for missing historical PCP and pulmonology records prior to final respiratory apportionment.</li>
                  </ul>
                </div>
              )}

              {suppEmailTab === 'partial' && (
                <div className="space-y-2.5">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                    <div><span className="text-slate-500">To:</span> Dr. Sameer Gupta</div>
                    <div><span className="text-slate-500">Subject:</span> [Applicant Name] - Supplemental Report - Completed</div>
                  </div>
                  <p>Hi Dr. Gupta, please find attached the completed Supplemental Report for <strong>[Applicant Name]</strong>:</p>
                  <ul className="space-y-1 pl-4 list-disc">
                    <li><strong>Upper &amp; Lower GI (MMI):</strong> Finalized at MMI with <strong>24% WPI</strong> (Upper GI) and <strong>15% WPI</strong> (Lower GI) based on objective endoscopy/pathology findings.</li>
                    <li><strong>Raw Record Audit Finding:</strong> <strong>Colonoscopy was normal</strong> (identified in raw scanned PDF despite omission from ROR summary; documented accurately in Discussion).</li>
                    <li><strong>Remaining Systems (Not MMI):</strong> Cardiovascular and endocrine conditions remain not MMI pending previously ordered diagnostic studies.</li>
                    <li><strong>Apportionment:</strong> Assigned <strong>preliminary 100% industrial</strong> apportionment pending receipt of requested historical <strong>Kaiser records</strong> (written request reiterated).</li>
                  </ul>
                </div>
              )}

              {suppEmailTab === 'direct' && (
                <div className="space-y-2.5">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                    <div><span className="text-slate-500">To:</span> Dr. Sameer Gupta</div>
                    <div><span className="text-slate-500">Subject:</span> [Applicant Name] - Direct Q&amp;A Supplemental - Completed</div>
                  </div>
                  <p>Hi Dr. Gupta, please find attached the Direct-Response Supplemental Report addressing Defense Counsel’s challenges point-by-point:</p>
                  <ul className="space-y-1 pl-4 list-disc">
                    <li><strong>Challenge 1 — Valvular Heart Impairment:</strong> Maintained at <strong>15% WPI</strong> based on serial echocardiogram findings and functional class documentation.</li>
                    <li><strong>Challenge 2 — Long COVID Deconditioning:</strong> Assigned <strong>12% WPI preliminary</strong> pending completion of <strong>CPET</strong> (prescription attached at end of report).</li>
                    <li><strong>Challenge 3 — Apportionment:</strong> Apportionment remains <strong>unchanged</strong>; no new substantial medical evidence was submitted to alter prior industrial/nonindustrial breakdown.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-xs text-slate-600">
              Ready to submit? Use the standardized point-wise supplemental email template for Dr. Gupta.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('communication-templates')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#03456D] hover:underline whitespace-nowrap"
            >
              Copy Submission Email <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 10 · Clinical SOPs · SOP 03 — Supplemental Reporting &amp; Diagnostic Prescriptions
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          SOP 03 — Supplemental Reports &amp; Prescriptions
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Supplemental format is determined at the Diver’s clinical discretion based strictly on the cover letter requests. Always inspect raw medical records independently, finalize every section supported by evidence, and generally use diagnostic prescriptions for investigations while requesting historical records in writing (or on a prescription when appropriate).
        </p>
      </div>

      <SopTimelineWorkspace nodes={nodes} />
    </div>
  );
}

export function ChapterDepositionSop({ completedIds, onToggleCheck, onNavigate }: ChecklistNavProps) {
  const depoQa = (start: number, end?: number) =>
    DEPO_CHECKLIST_ITEMS.slice(start, end).map((label, offset) => ({
      id: `depo-${start + offset}`,
      label,
    }));

  const renderSectionCards = (start: number, end: number) => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {DEPO_SECTIONS.slice(start, end).map(([title, desc]) => (
        <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="font-mono text-xs font-semibold text-[#03456D]">{title}</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">{desc}</p>
        </div>
      ))}
    </div>
  );

  const nodes: SopTimelineNode[] = [
    {
      id: 'brief-1',
      eyebrow: '01. Overview',
      title: 'Brief Sections 01–03',
      subtitle: 'Case overview, summary & Q&A audit',
      doText:
        'Explain explicitly WHY opinions evolved and audit every sub-component of prior attorney questions accurately.',
      neverText:
        'Never mark a multi-part attorney question “Fully answered” if any sub-component was deferred or left unaddressed.',
      qaItems: depoQa(0, 3),
      renderContent: () => renderSectionCards(0, 3),
    },
    {
      id: 'brief-2',
      eyebrow: '02. Evidence',
      title: 'Brief Sections 04–06',
      subtitle: 'Chronology, evolution & opinion matrix',
      doText:
        'List original and amended supplementals separately and cite exact Report + Page numbers in the Confirmed Opinion Matrix.',
      neverText:
        'Never assume an unchanged issue (like MMI) was re-addressed in the latest supplemental—trace it back to the report that last explicitly addressed it.',
      qaItems: depoQa(3, 6),
      renderContent: () => renderSectionCards(3, 6),
    },
    {
      id: 'brief-3',
      eyebrow: '03. Summary',
      title: 'Brief Sections 07–09',
      subtitle: 'Objective timeline, TD & quick-ref',
      doText:
        'Separate Dr. Gupta’s internal medicine restrictions from other specialists and distill key numbers onto a crisp one-page Quick-Reference Sheet.',
      neverText:
        'Never equate unemployment with a medical work restriction or omit disputed objective parameters from the timeline.',
      qaItems: depoQa(6),
      renderContent: () => renderSectionCards(6, 9),
    },
    {
      id: 'teaching',
      eyebrow: '04. Prep',
      title: 'Teaching & Anticipated Qs',
      subtitle: 'Golden rules & cross-exam prep',
      doText:
        'Document history-vs-record discrepancies neutrally and add Anticipated Attorney Questions whenever cross-examination red flags appear.',
      neverText:
        'Never introduce unsupported clinical opinions that do not appear in Dr. Gupta’s signed reports.',
      renderContent: () => (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h4 className="text-sm font-semibold text-slate-950">Four Golden Rules for Deposition Briefs</h4>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700">
                <li>• <strong>Never assume an issue was finalized</strong> simply because a later supplemental was issued (e.g., an amended supplemental revising apportionment may leave MMI and impairment open).</li>
                <li>• <strong>Trace every opinion to its exact source &amp; page number</strong> so Dr. Gupta can verify quotes on the record.</li>
                <li>• <strong>Document objective discrepancies neutrally</strong> (reported history vs. contemporaneous clinical records and how they impacted opinion shifts).</li>
                <li>• <strong>Never introduce unsupported opinions</strong> not present in Dr. Gupta’s signed reports.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h4 className="text-sm font-semibold text-slate-950">Optional Section: Anticipated Attorney Questions</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Not mandatory for every case, but high-value whenever you spot red flags likely to draw cross-examination:
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#035D44]" /><span>Discrepancies between earlier and later reports.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#035D44]" /><span>Shifts in causation, impairment, or apportionment percentages.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#035D44]" /><span>Contradictions between reported history and objective medical evidence.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#035D44]" /><span>Previously unanswered or partially answered attorney questions.</span></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-xs text-slate-600">
              Send the brief with a concise point-wise snapshot before the deposition date and mark Completed – Deposition Prelim (Green).
            </p>
            <button
              type="button"
              onClick={() => onNavigate('communication-templates')}
              className="text-xs font-medium text-[#03456D] hover:underline whitespace-nowrap"
            >
              Copy Deposition Email Template →
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 11 · Clinical SOPs · SOP 04 — Internal Deposition Preparation Brief
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          SOP 04 — Deposition Preliminary Briefs
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Prepares a fast-retrieval internal clinical brief so Dr. Gupta can recall every prior report, trace exactly why opinions evolved, and answer attorney questioning accurately in seconds without flipping through hundreds of pages.
        </p>
      </div>

      {/* Operational Rules Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Submission Timing', 'Submit anytime before the deposition date (earlier is better; no strict lead minimum).'],
          ['Format Flexibility', '9-section baseline — add/remove sections based on case complexity.'],
          ['Post-Deposition Duties', 'None. Dr. Gupta attends independently; no post-depo report is drafted unless a later supplemental arrives.'],
          ['Tracker & Folder Status', 'Mark Completed – Deposition Prelim (Green) immediately upon emailing Dr. Gupta.'],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-[#03456D]">{title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
          </div>
        ))}
      </div>

      <SopTimelineWorkspace
        nodes={nodes}
        completedIds={completedIds}
        onToggleCheck={onToggleCheck}
      />
    </div>
  );
}
