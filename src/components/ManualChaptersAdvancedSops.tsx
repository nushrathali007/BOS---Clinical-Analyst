import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  CheckSquare,
  FileCheck2,
  FileText,
  Scale,
  Square,
  Stethoscope,
} from 'lucide-react';
import {
  type ChapterId,
  DEPO_CHECKLIST_ITEMS,
  PPMC_PORTAL_URL,
  QME_CHECKLIST_ITEMS,
} from '../data/manualData';

interface ChecklistNavProps {
  completedIds: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onNavigate: (id: ChapterId) => void;
}

export function ChapterQmeAmeSop({ completedIds, onToggleCheck, onNavigate }: ChecklistNavProps) {
  const [evalType, setEvalType] = useState<'initial' | 'followup' | 'matrix'>('initial');
  const doneCount = QME_CHECKLIST_ITEMS.filter((_, i) => completedIds[`qme-${i}`]).length;

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 09 · Clinical SOPs · SOP 02 — Combined QME &amp; AME Evaluation Workflow
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          SOP 02 — QME &amp; AME Evaluations (Initial &amp; Follow-Up)
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          QME and AME evaluations follow an identical 3-stage operational structure. Switch between <strong>Initial</strong>, <strong>Follow-Up (Re-Evaluation)</strong>, and the <strong>Consolidated Comparison Matrix</strong> below.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setEvalType('initial')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              evalType === 'initial' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Initial QME / AME (3-Stage)
          </button>
          <button
            type="button"
            onClick={() => setEvalType('followup')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              evalType === 'followup' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Follow-Up / Re-Eval (3-Stage)
          </button>
          <button
            type="button"
            onClick={() => setEvalType('matrix')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              evalType === 'matrix' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Initial vs. Follow-Up Matrix
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('communication-templates')}
          className="text-xs font-medium text-[#03456D] hover:underline whitespace-nowrap"
        >
          Open Copyable QME Emails →
        </button>
      </div>

      {evalType === 'initial' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 1 · Stakeholder Package</p>
              <h3 className="mt-1.5 text-base font-semibold text-slate-950">Incoming Baseline</h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600">
                <li>• Raw medical records + hyperlinked PDF + editable Word ROR.</li>
                <li>• Demographic sheet, AA &amp; DA cover letters, QME panel letter, intake forms.</li>
                <li>• Historian-prepared template (HPI, MOI, occupation, PMH, meds, ADLs, ROS pre-populated; Current Diagnosis &amp; Work Restrictions blank).</li>
                <li>• Check historian notes flagging DOI, CT period, or ROR page-count discrepancies.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#B8D7E6] bg-[#F4F8FB] p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 2 · Preliminary Report (Yellow)</p>
              <h3 className="mt-1.5 text-base font-semibold text-slate-950">Before Applicant Exam</h3>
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
              <h3 className="mt-1.5 text-base font-semibold text-slate-950">After Dr. Gupta Sees Applicant</h3>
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
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              ADLs are often updated twice: first at the <strong>Preliminary stage</strong> whenever raw records document functional difficulties the historian marked as “no difficulty” (always justified via Word comments), and again at <strong>Finalization</strong> based on Dr. Gupta’s evaluation notes. Supporting evidence combines verbatim bold+underlined excerpts with cropped raw-record screenshots (labs, imaging, medication lists) so Dr. Gupta can verify critical facts instantly.
            </p>
          </div>
        </div>
      )}

      {evalType === 'followup' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 1 · Prior Reports &amp; Intake</p>
              <h3 className="mt-1.5 text-base font-semibold text-slate-950">Historical &amp; Interval Baseline</h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600">
                <li>• Review all prior medical-legal reports &amp; deposition transcripts chronologically.</li>
                <li>• Identify Dr. Gupta’s latest confirmed opinions across all 7 clinical opinion sections.</li>
                <li>• Review current cover letters, interval history, updated PMH, and newly supplied AA + DA records.</li>
                <li>• Flag any internal contradictions carried in prior reports before drafting.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#B8D7E6] bg-[#F4F8FB] p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Stage 2 · Follow-Up Prelim (Yellow)</p>
              <h3 className="mt-1.5 text-base font-semibold text-slate-950">Carry Forward &amp; Audit</h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
                <li>• Carry forward Current Diagnosis, Causation, P&amp;S, Impairment, Apportionment, Work Restrictions &amp; Future Care from latest prior report.</li>
                <li>• Attach EAMS + current cover letter screenshots and add newly received evidence &amp; additional internal medicine conditions.</li>
                <li>• Use <strong>Word comments</strong> to distinguish newly added records/conditions from carried-forward opinions.</li>
                <li>• Email concise “Changes I made” summary; mark <strong>Completed – Prelim (Yellow)</strong>.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
              <p className="font-mono text-xs font-semibold text-[#035D44]">Stage 3 · Post-Exam Finalization (Green)</p>
              <h3 className="mt-1.5 text-base font-semibold text-slate-950">Resolve, Update &amp; Finalize</h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
                <li>• Update Current Diagnosis with exam findings, new records, contributing factors, and clarify any unevaluated conditions.</li>
                <li>• Resolve any carried-forward P&amp;S/MMI wording contradictions; establish MMI as of re-evaluation date when instructed.</li>
                <li>• Update AMA Guides Impairment (exam + objective evidence + treatment history + table/class/WPI); review prior Apportionment % before updating reasoning.</li>
                <li>• Clarify internal-medicine Work Restrictions (deferring unrelated specialties) &amp; update Future Medical Care.</li>
                <li>• Incorporate complete <strong>combined AA + DA ROR</strong> verbatim, remove all Word comments, send one consolidated email, and mark <strong>Completed – F/U (Green)</strong>.</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
        </div>
      )}

      {evalType === 'matrix' && (
        <div className="space-y-5">
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Workflow Step</th>
                  <th className="px-4 py-3">Initial QME / AME</th>
                  <th className="px-4 py-3">Follow-Up (Re-Evaluation)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['Review cover letters', 'Required', 'Required'],
                  ['Review previous evaluator reports', 'Where available', 'Essential (chronological review)'],
                  ['Review raw records & ROR', 'Required', 'Required (incl. combined AA + DA ROR)'],
                  ['Review historian-provided history', 'Required', 'Required'],
                  ['Review interval history', 'Where applicable', 'Required'],
                  ['Update ADLs & clean up negative ROS', 'As applicable (2-pass ADLs)', 'As applicable'],
                  ['Prepare Current Diagnosis', 'Develop from available evidence', 'Carry forward and update'],
                  ['Previous medical-legal opinions (7 sections)', 'Generally unavailable (leave templates)', 'Carry forward into preliminary & audit'],
                  ['Supporting screenshots & published literature', 'As applicable / where relevant', 'As applicable / where relevant'],
                  ['Post-appointment finalization', 'Based on evaluation findings', 'Based on evaluation + previous opinions'],
                  ['Preliminary tracker status', 'Completed – Prelim (Yellow)', 'Completed – Prelim (Yellow)'],
                  ['Final tracker status', 'Completed – Initial Evaluation (Green)', 'Completed – F/U (Green)'],
                ].map(([step, init, fu]) => (
                  <tr key={step}>
                    <td className="px-4 py-3 font-medium text-slate-900">{step}</td>
                    <td className="px-4 py-3 text-slate-600">{init}</td>
                    <td className="px-4 py-3 text-slate-800">{fu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Accurate Remaining Clarifications Note */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-3 text-xs text-slate-700">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#03456D]" />
        <p className="leading-relaxed">
          <strong>SOP Status:</strong> Both complete 3-stage examples (Initial and Follow-Up QME/AME) are now reviewed and verified. Final operational clarifications (ideal prelim lead time, exam-note handoff channel, literature discretion, administrative placeholder ownership, and consolidated QA rules) are pending final confirmation.
        </p>
      </div>

      {/* Interactive QME / AME Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">QME / AME Preparation &amp; Finalization Checklist</h3>
          </div>
          <span className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">
            {doneCount}/{QME_CHECKLIST_ITEMS.length} verified
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
          {QME_CHECKLIST_ITEMS.map((item, idx) => {
            const key = `qme-${idx}`;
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

export function ChapterSupplementalSop({ onNavigate }: { onNavigate: (id: ChapterId) => void }) {
  const [archetype, setArchetype] = useState<'comprehensive' | 'partial' | 'direct'>('comprehensive');

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 10 · Clinical SOPs · SOP 03 — Supplemental Reporting &amp; Diagnostic Prescriptions
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          SOP 03 — Supplemental Reports &amp; Prescriptions
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Supplemental format is determined at the Diver’s clinical discretion based strictly on the cover letter requests. Always inspect raw medical records independently, finalize every section supported by evidence, and separate diagnostic prescriptions from written record requests.
        </p>
      </div>

      {/* 3 Established Supplemental Archetypes */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Three Supplemental Archetypes (Diver Format Discretion)
          </h3>
          <div className="inline-flex items-center rounded-lg bg-slate-100 p-1">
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

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          {archetype === 'comprehensive' && (
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Archetype 1 · Full Update Following Diagnostic Testing</p>
              <h4 className="text-lg font-semibold text-slate-950">Comprehensive Finalization Supplemental</h4>
              <p className="text-sm leading-relaxed text-slate-600">
                Used when requested diagnostic tests arrive and the cover letter asks for final medical determinations. Use the previous signed report as the structural baseline: embed the cover letter screenshot under Discussion, update Current Diagnosis with new objective findings, confirm or refine Causation, establish MMI/P&amp;S, assign condition-specific AMA Guides impairment ratings, address conditional/presumption apportionment (deferring legal applicability to the trier of fact), and detail Work Restrictions and Future Medical Treatment.
              </p>
            </div>
          )}

          {archetype === 'partial' && (
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Archetype 2 · Selective Finalization + Reiterated Requests</p>
              <h4 className="text-lg font-semibold text-slate-950">Partial Finalization with Outstanding Records / Studies</h4>
              <p className="text-sm leading-relaxed text-slate-600">
                Audit every previously requested investigation against newly supplied records. An applicant can reach MMI and receive impairment ratings for well-documented conditions while other systems remain preliminary or deferred pending outstanding studies (e.g., sleep study, extended cardiac monitor, historical clinic records). Reiterate missing diagnostic tests with embedded <strong>Prescriptions</strong> and reiterate missing historical records in written paragraphs—explaining exactly which opinion depends on each item.
              </p>
            </div>
          )}

          {archetype === 'direct' && (
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold text-[#03456D]">Archetype 3 · Focused Rebuttal &amp; Clarification</p>
              <h4 className="text-lg font-semibold text-slate-950">Attorney-Directed Direct-Response Supplemental</h4>
              <p className="text-sm leading-relaxed text-slate-600">
                When counsel challenges prior opinions or poses numbered clarification questions, <strong>do not reproduce the entire previous report</strong>. Structure directly around the cover letter: embed the cover letter screenshot, address each challenged condition individually (using structured lab comparison tables when clearer than prose), objectively document any history-vs-record discrepancies without speculating about intent, reproduce each attorney question verbatim in original numbering with its answer directly beneath, and place grouped diagnostic prescriptions at the end.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Critical Field Rules: Raw Records + Stakeholder Baselines */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-[#03456D]" />
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Strict Rule: Prescriptions (Tests Only) vs. Written Record Requests
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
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
                  <td className="px-4 py-3 font-semibold text-rose-700">No — Never</td>
                  <td className="px-4 py-3 text-slate-600">Written request at end of Current Diagnosis / Apportionment</td>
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
      </section>

      {/* 17-Step Universal Supplemental Workflow */}
      <section className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
          <h3 className="text-base font-semibold text-slate-950">Universal 17-Step Supplemental Workflow</h3>
          <button
            type="button"
            onClick={() => onNavigate('communication-templates')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#03456D] hover:underline"
          >
            Copy Submission Email <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs leading-relaxed text-slate-700">
          {[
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
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-2">
              <span className="font-mono font-semibold text-[#03456D] tabular-nums">
                {String(i + 1).padStart(2, '0')}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function ChapterDepositionSop({ completedIds, onToggleCheck, onNavigate }: ChecklistNavProps) {
  const doneCount = DEPO_CHECKLIST_ITEMS.filter((_, i) => completedIds[`depo-${i}`]).length;

  return (
    <div className="space-y-10">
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

      {/* 9-Section Standard Brief Architecture */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              Standard 9-Section Deposition Brief Architecture
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('communication-templates')}
            className="text-xs font-medium text-[#03456D] hover:underline"
          >
            Copy Deposition Email Template →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ['01. Case & Deposition Overview', '2-column table: Applicant, Employer, Occupation, Injury, WCAB/EAMS, Claim #, Evaluator, AA & DA Counsel, Depo Date/Time/Format, Latest Signed Report.'],
            ['02. Point-Wise Case Summary', 'Concise progression of reports, initial vs. current opinions, new objective evidence, history discrepancies, and explicitly WHY opinions changed.'],
            ['03. Prior Attorney Questions Audit', 'Table classifying every prior attorney question as Fully answered, Partially answered, Unanswered, or Deferred (verify sub-components carefully).'],
            ['04. Report & Deposition Chronology', 'Date | Document | Main Development table — always list original and amended supplementals separately to keep progression clear.'],
            ['05. Report-by-Report Evolution', 'Detailed breakdown of every prior report (Diagnoses → Future Care) & prior transcript, each ending with an “Important Development” takeaway.'],
            ['06. Current Confirmed Opinion Matrix', 'Consolidated table of Dr. Gupta’s latest position with exact Report + Page citations. Trace unchanged issues (e.g. MMI) back to the report that last explicitly addressed them.'],
            ['07. Key Objective Medical Chronology', 'Targeted timeline of disputed objective parameters (e.g., weight/BMI, BP readings, labs, cardiac or pulmonary tests) from pre-employment through post-employment.'],
            ['08. TD & Work Status Summary', 'Separates restrictions assigned by other specialists from Dr. Gupta’s internal medicine opinion. Note: being unemployed does not itself equal a medical restriction.'],
            ['09. One-Page Quick-Reference Sheet', 'Rapid retrieval card: latest signed report, current apportionment %, key pre-existing & industrial factors, MMI, impairment, pending tests, and key reports to keep open.'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#03456D]">{title}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Critical Teaching Principles & Optional Anticipated Questions */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-5">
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

      {/* Interactive Deposition QA Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">Deposition Preliminary QA Checklist</h3>
          </div>
          <span className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">
            {doneCount}/{DEPO_CHECKLIST_ITEMS.length} verified
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
          {DEPO_CHECKLIST_ITEMS.map((item, idx) => {
            const key = `depo-${idx}`;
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
