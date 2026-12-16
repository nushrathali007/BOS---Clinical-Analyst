import React from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import type { ChapterId } from '../data/manualData';

interface NavProps {
  onNavigate: (id: ChapterId) => void;
}

export function ChapterOverview({ onNavigate }: NavProps) {
  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 01 · Foundation · Oceans Dive Manual Template v5 (BOS Track)
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Introduction &amp; Role Scope
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          This operational manual equips an incoming Oceans Business Operations Specialist (Diver) to independently prepare medical-legal documentation, manage case workflows, and support Dr. Sameer Gupta, MD without exposing any patient-identifiable information.
        </p>
      </div>

      {/* Key Role Facts Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Oceans Designation', value: 'Lead Specialist – Business Operations' },
          { label: 'Functional Role', value: 'Medical Writer / Clinical Analyst' },
          { label: 'Direct Reporting Manager', value: 'Dr. Sameer Gupta, MD (Sole Client Supervisor)' },
          { label: 'Employer & Pod Leader', value: 'Oceans · Pod Leader: Rilwan' },
          { label: 'Department & Focus', value: 'Medical-Legal Operations (Internal Medicine)' },
          { label: 'Template Scope', value: 'BOS Track Only (AOS, CMS, COS, FAS, FOS, MOS Excluded)' },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">{item.label}</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Five Core Responsibility Pillars */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <ClipboardList className="h-5 w-5 text-[#03456D]" />
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Core Responsibilities
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              num: '01',
              title: 'Medical Record Review',
              bullets: [
                'Review incoming medical records (10 to 10,000+ pages) thoroughly.',
                'Establish accurate chronological histories and separate pre-existing vs. industrial conditions.',
                'Apply selective bold + underline highlighting to clinically relevant supporting evidence.',
                'Flag record gaps, contradictory findings, and missing diagnostic studies.',
              ],
            },
            {
              num: '02',
              title: 'Medical-Legal Report Preparation',
              bullets: [
                'Prepare QME preliminary reports, SIBTF preliminary & final reports, and Supplemental reports.',
                'Draft supporting clinical summaries, in-report diagnostic prescriptions, and specialist referrals.',
                'Attach verified EAMS and cover letter screenshots in designated report locations.',
                'Deliver clean, audit-ready drafts to Dr. Gupta well ahead of deadlines.',
              ],
            },
            {
              num: '03',
              title: 'Independent Clinical Analysis',
              bullets: [
                'Draft Current Diagnoses, Discussion, Causation, P&S / MMI status, AMA Impairment Ratings, Apportionment, ADLs, Work Restrictions, and Future Medical Treatment.',
                'Support clinical reasoning with AMA Guides (local PDF) and peer-reviewed PubMed studies.',
                'All medical opinions remain strictly subject to Dr. Gupta’s final clinical audit and approval.',
              ],
            },
            {
              num: '04',
              title: 'Quality Assurance & Administration',
              bullets: [
                'Verify every factual claim against source records and maintain consistency with prior signed reports.',
                'Confirm every cover letter question and objection has been addressed.',
                'Maintain the Google Sheets Evaluation Database, cross-check Google Calendar, and send point-wise submission emails.',
              ],
            },
          ].map((pillar) => (
            <div key={pillar.num} className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#03456D] tabular-nums">
                {pillar.num}. {pillar.title}
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                {pillar.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#03456D]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Oceans Manual Governance Rules */}
      <section className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#03456D]" />
          <h3 className="text-base font-semibold text-slate-950">
            Oceans Dive Manual v5 Governance Requirements
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-700 sm:grid-cols-2">
          {[
            'Preserve original Sales Intake Notes without editing.',
            'Update client preferences, contacts, and SOPs weekly.',
            'Customize BOS SOPs extensively around actual medical-legal responsibilities.',
            'Exclude AOS, CMS, COS, FAS, FOS, MOS, and Pirate SOP tracks.',
            'Never include passwords, payment details, or real patient identifiers (PHI).',
            'Ensure another medically trained Diver can transition into the role smoothly.',
          ].map((rule) => (
            <div key={rule} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#035D44]" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-slate-200/80">
          <button
            type="button"
            onClick={() => onNavigate('client-practice')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#03456D] px-4 py-2 text-xs font-medium text-white hover:bg-[#023250] transition-colors whitespace-nowrap"
          >
            Next: Client &amp; Practice Overview
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sibtf-sop')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            Jump to SIBTF SOP (July 2026 Alert)
          </button>
        </div>
      </section>
    </div>
  );
}

export function ChapterClientPractice({ onNavigate }: NavProps) {
  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 02 · Foundation · Pre-Integration Research
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Client, Practice &amp; External Stakeholders
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Dr. Sameer Gupta owns and operates Sniffles &amp; Itch in Temecula, California. The practice itself is not registered with Oceans; Oceans supplies the Business Operations Specialist to support Dr. Gupta’s California workers’ compensation medical-legal operations.
        </p>
      </div>

      {/* Practice & Physician 2-column table cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
        <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#03456D]" />
              <h3 className="text-base font-semibold text-slate-950">Practice Profile — Sniffles &amp; Itch</h3>
            </div>
            <a
              href="https://snifflesanditch.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#03456D] hover:underline whitespace-nowrap"
            >
              snifflesanditch.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <dl className="mt-4 divide-y divide-slate-100 text-sm">
            {[
              ['Practice Name', 'Sniffles & Itch (Serving Temecula Valley since 2014)'],
              ['Address', '41715 Winchester Road, Suite 206, Temecula, CA 92590'],
              ['Office Hours', 'Monday–Friday, 8:00 AM – 5:00 PM Pacific Time (PST/PDT)'],
              ['Administrative Days', 'Monday and Friday'],
              ['Telephone', '(951) 296-0795'],
              ['Clinical Focus', 'Allergy testing, immunotherapy, asthma, food/env allergies, eczema, urticaria, immunodeficiency, EoE, anaphylaxis'],
              ['Diver Scope', 'Primarily concentrated on the medical-legal side (QME, IME, SIBTF, Supplementals, Reevaluations)'],
            ].map(([k, v]) => (
              <div key={k} className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-medium text-slate-500">{k}</dt>
                <dd className="sm:col-span-2 text-slate-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <Stethoscope className="h-4 w-4 text-[#03456D]" />
            <h3 className="text-base font-semibold text-slate-950">Physician Profile — Dr. Sameer Gupta, MD</h3>
          </div>
          <dl className="mt-4 divide-y divide-slate-100 text-sm">
            {[
              ['Primary Clinical Specialty', 'Allergy and Immunology (Board Certified)'],
              ['Medical-Legal Specialty', 'Internal Medicine (California WCAB / QME)'],
              ['Medical School', 'Northwestern University, Feinberg School of Medicine'],
              ['Residency', 'Internal Medicine — Scripps Clinic, La Jolla'],
              ['Fellowship', 'Allergy and Immunology — Scripps Clinic'],
              ['Prior Leadership', 'Chief of Allergy Department, Kaiser Permanente, Bakersfield'],
              ['Operational Priorities', 'Medically substantiated accuracy, consistency with prior opinions, proactive gap detection, minimal revision burden'],
            ].map(([k, v]) => (
              <div key={k} className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-medium text-slate-500">{k}</dt>
                <dd className="sm:col-span-2 text-slate-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* External Stakeholders Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[#03456D]" />
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              External Stakeholders &amp; Communication Scope
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('systems-security')}
            className="text-xs font-medium text-[#03456D] hover:underline"
          >
            Open Portal Links →
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3.5">Organization</th>
                <th className="px-5 py-3.5">Case Types</th>
                <th className="px-5 py-3.5">Current Status</th>
                <th className="px-5 py-3.5">Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-4 font-semibold text-slate-900">Arrowhead Evaluation Services</td>
                <td className="px-5 py-4 text-slate-600">QME, Supplemental, and SIBTF evaluations</td>
                <td className="px-5 py-4 font-medium text-emerald-700">Active</td>
                <td className="px-5 py-4">
                  <a
                    href="https://arrowheadeval.sharefile.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#03456D] hover:underline"
                  >
                    ShareFile <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-semibold text-slate-900">Premier Physicians Management Company (PPMC)</td>
                <td className="px-5 py-4 text-slate-600">QME, Supplemental, and occasional SIBTF cases</td>
                <td className="px-5 py-4 font-medium text-emerald-700">Active</td>
                <td className="px-5 py-4">
                  <a
                    href="https://files.ppmcltd.com/HTCOMNET/Default.aspx?action=download&file=Dr.%20S%20Gupta%2FBilled%20Reports/Flores%2C%20Fernando%20QME%2010.17.26%20SG.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#03456D] hover:underline"
                  >
                    PPMC Files <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-semibold text-slate-900">OrganizeMed</td>
                <td className="px-5 py-4 text-slate-600">Primarily SIBTF evaluations (not QMEs)</td>
                <td className="px-5 py-4 font-medium text-amber-700">Temporarily Paused</td>
                <td className="px-5 py-4">
                  <a
                    href="https://doctor.organizemed.com/app/dashboard"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#03456D] hover:underline"
                  >
                    Dashboard <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* OrganizeMed Pause Note */}
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-5 flex items-start gap-3.5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div className="text-sm text-amber-950">
            <p className="font-semibold">OrganizeMed — Temporary Pause (July 2026 SIBTF Changes)</p>
            <p className="mt-1 leading-relaxed text-amber-900">
              Note exact spelling: <strong>OrganizeMed</strong>. Following the July 2026 California SIBTF legislative updates, new assignments from OrganizeMed are paused. The relationship remains active, and cases may resume once updated qualification rules are finalized in 2027.
            </p>
          </div>
        </div>
      </section>

      {/* Full Workflow Team Structure */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          End-to-End Case Team &amp; Responsibilities
        </h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Stakeholder</th>
                <th className="px-5 py-3">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['Dr. Sameer Gupta, MD', 'Applicant examination, final medical opinions, clinical decisions, final audit, and sole external report submission.'],
                ['Diver — BOS (Lead Specialist)', 'Medical record analysis, prelim/SIBTF/supplemental drafting, calendar cross-checks, database tracking, direct stakeholder admin follow-ups, and QA.'],
                ['Historian', 'Obtains and populates applicant medical, occupational, medication, surgical, ADL, and review-of-systems history inside incoming templates.'],
                ['Medical Record Review Team', 'Compiles the chronological Review of Records (ROR) supplied alongside case packets.'],
                ['Arrowhead / PPMC / OrganizeMed', 'Case scheduling, portal hosting, template delivery, and administrative coordination (Diver is typically CC’d on emails).'],
                ['Attorneys (Applicant / Defense)', 'Supply cover letters, medical records, legal questions, and finalization or supplemental requests.'],
                ['Oceans Pod Leader (Rilwan)', 'Oceans internal support, leave approval routing (after Dr. Gupta), and organizational escalation.'],
              ].map(([role, resp]) => (
                <tr key={role}>
                  <td className="px-5 py-3.5 font-medium text-slate-900 whitespace-nowrap">{role}</td>
                  <td className="px-5 py-3.5 text-slate-600">{resp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function ChapterManagementEscalation({ onNavigate }: NavProps) {
  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Chapter 03 · Foundation · Integration Call &amp; Definition of Success
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Management Style, Clinical Autonomy &amp; Escalation
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Dr. Gupta runs a hands-off, high-trust medical-legal workflow. As a medically qualified professional, the Diver is actively encouraged to independently apply clinical judgment, draft opinions, and resolve routine administrative questions before escalating.
        </p>
      </div>

      {/* Decision-Making Authority Matrix */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          Decision-Making Authority Matrix
        </h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Activity</th>
                <th className="px-5 py-3">Diver (BOS)</th>
                <th className="px-5 py-3">Dr. Sameer Gupta, MD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['Medical record review & highlighting', 'Independently completes', 'Reviews as needed'],
                ['Preliminary & supplemental report drafting', 'Independently drafts', 'Reviews & edits'],
                ['Causation, P&S, AMA impairment & apportionment', 'Independently drafts using clinical judgment', 'Final clinical determination'],
                ['Condition-specific work restrictions', 'Independently drafts (post-exam)', 'Final determination'],
                ['Chasing missing records / histories from stakeholders', 'Independently coordinates via Gmail/Quo', 'Involved only if escalated'],
                ['Misaddressed supplemental verification', 'Independently clarifies with stakeholder', 'Not required unless disputed'],
                ['Final report audit', 'Internal QA verification', 'Mandatory physician audit'],
                ['External submission to Arrowhead / PPMC / OrganizeMed', 'Never submits directly', 'Sole responsibility'],
              ].map(([act, diver, doc]) => (
                <tr key={act} className={act.includes('External submission') ? 'bg-[#F4F8FB]' : ''}>
                  <td className="px-5 py-3.5 font-medium text-slate-900">{act}</td>
                  <td className={`px-5 py-3.5 ${diver.includes('Never') ? 'font-semibold text-rose-700' : 'text-slate-600'}`}>
                    {diver}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">{doc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Learning Curve & Proactive Buffer */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-semibold text-slate-950">Proactive Deadline Management</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
            <li>
              <strong className="text-slate-900">1–2 Month Early Buffer:</strong> Established working practice is to complete assigned reports 1–2 months ahead of deadlines when received early, giving Dr. Gupta space to audit and submit at his own pace.
            </li>
            <li>
              <strong className="text-slate-900">Same-Day Exam Finalization:</strong> On QME appointment days (typically 3 patients), finalize reports the same day using Dr. Gupta’s post-exam notes. On heavy days (5–6 patients), finalize 3 the same day and the remaining 2 the next working day.
            </li>
            <li>
              <strong className="text-slate-900">Quality Over Quantity:</strong> There is no daily/weekly report quota. Fewer correction calls or revision emails from Dr. Gupta is the primary informal indicator of success.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-6">
          <h3 className="text-base font-semibold text-slate-950">The 2–3 Month Clinical Calibration Curve</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Dr. Gupta has a nuanced clinical style for rating impairment and addressing specific stakeholder expectations that cannot be reduced to a static rulebook. Expect closer feedback during the first 2–3 months, treat every edit call as a reusable rule for future cases, and build your own local reference archive.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            <strong className="text-slate-950">Attention to Minute Clinical Details:</strong> A brief mention of foot numbness or decreased distal sensation in a diabetic applicant inside thousands of ROR pages can signal diabetic peripheral neuropathy—prompting diagnostic testing or supporting higher AMA Guides impairment (subject to Dr. Gupta’s review).
          </p>
        </div>
      </div>

      {/* 5-Level Triage Prioritization Framework */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          Task Prioritization &amp; Triage Framework
        </h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Priority Tier</th>
                <th className="px-5 py-3">Assignment Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['01 · Critical', 'Imminent deadlines (e.g., 1-week turnaround), urgent physician requests, and outstanding prelims for upcoming appointments.'],
                ['02 · High', 'Same-day QME finalizations following patient exams and reports with approaching due dates.'],
                ['03 · Medium', 'Complex cases with massive medical record packets (up to 10,000+ pages) requiring deep review and PubMed research.'],
                ['04 · Routine', 'Standard supplementals and upcoming prelims with ample 1–2 month preparation lead time.'],
                ['05 · Development', 'PubMed clinical research, reviewing Dr. Gupta’s prior edits, AMA Guides study, and SOP improvements during open hours.'],
              ].map(([tier, scope]) => (
                <tr key={tier}>
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#03456D] whitespace-nowrap tabular-nums">{tier}</td>
                  <td className="px-5 py-3.5 text-slate-700">{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Escalation Routing */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">
            Escalation Protocol: Physician vs. Direct Stakeholder Action
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('communication-templates')}
            className="text-xs font-medium text-[#03456D] hover:underline"
          >
            View Copyable Escalation Emails →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h4 className="text-sm font-semibold text-slate-950">Escalate to Dr. Gupta</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>• Significantly contradictory medical findings across records.</li>
              <li>• Substantial shift required in a prior medical opinion.</li>
              <li>• Missing diagnostic evidence that blocks impairment/causation conclusions.</li>
              <li>• Urgent live report clarification (Quo call or Google Meet screen share).</li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h4 className="text-sm font-semibold text-slate-950">Handle Directly with Stakeholders</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>• Supplemental request accidentally addressed to another physician.</li>
              <li>• Missing applicant history, ROR, or deposition transcript before an assignment.</li>
              <li>• Critical blockers (cover letter citing unprovided records or non-existent prior opinions — flag Red).</li>
              <li>• Routine portal account follow-ups once established in the role.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Delegation Split & Confirmed Role Boundaries */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
          Delegation Boundaries &amp; Confirmed Non-Applicable Duties
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h4 className="text-sm font-semibold text-slate-950">Core Clinical Duties (Medical Training Required)</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              The primary purpose of this role is clinical interpretation: reviewing records, identifying subtle complications, causation analysis, AMA impairment rating, apportionment, work restrictions, future care, and answering attorney questions. These cannot be delegated to non-medical staff.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h4 className="text-sm font-semibold text-slate-950">Administrative Duties &amp; Single-Diver Reality</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Document retrieval, tracker updates, calendar maintenance, and routine missing-record follow-ups require limited medical expertise, but operations consist strictly of Dr. Gupta and one Diver—so the Diver handles both tracks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ['Formal Quarterly Goals', 'None — Driven by Incoming Cases'],
            ['Weekly / Monthly Admin', 'None Outside Active Cases'],
            ['Recruiting / Managing Staff', 'Not Applicable (1 Diver Only)'],
            ['Billing & Cancellation Fees', 'Not Applicable (Stakeholders Bill)'],
          ].map(([label, val]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-4">
              <p className="text-xs font-medium text-slate-500">{label}</p>
              <p className="mt-1 text-xs font-semibold text-slate-900">{val}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Observed Opportunities — Implemented Initiatives */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              Observed Opportunities — Implemented Diver Initiatives
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Operational improvements already built and deployed beyond baseline delegated duties.
            </p>
          </div>
          <a
            href="https://candid-lolly-6afec9.netlify.app/#metrics"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-[#03456D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#023250] transition-colors whitespace-nowrap"
          >
            Open Medical-Legal Case Tracker
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Observed Opportunity</th>
                <th className="px-5 py-3">Implemented Initiative</th>
                <th className="px-5 py-3">Operational Benefit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ['Limited visibility of pending deadlines & metrics', 'Built a dedicated Medical-Legal Case Tracker web dashboard', 'Centralized workload, due dates, history & analytics'],
                ['Disconnected Sheets, Calendar, Tasks & Gmail', 'Engineered Google Apps Script automation across Workspace', 'Automated reminders, tasks & historical Drive folders'],
                ['Identifying pending vs. blocked cases rapidly', 'Implemented 3-color status system (Green / Yellow / Red ISSUES)', 'Instant visual triage in tracker and macOS Finder'],
                ['Long, messy folder names for repeat applicants', 'Introduced sequential folder naming (Applicant A, 2, 3)', 'Clean retrieval cross-referenced to tracker history'],
                ['Repetitive stakeholder follow-ups & clinical QA', 'Standardized follow-up templates & local reference archive', 'Faster outreach and consistent physician alignment'],
                ['Single-point-of-failure tracking risk', 'Retained Google Sheets Evaluation Database as live backup', 'Guaranteed operational continuity'],
              ].map(([opp, init, ben]) => (
                <tr key={opp}>
                  <td className="px-5 py-3.5 text-slate-600">{opp}</td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">{init}</td>
                  <td className="px-5 py-3.5 text-[#035D44] font-medium">{ben}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
