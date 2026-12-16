import {
  CASE_TRACKER_URL,
  CHAPTERS,
  COPY_TEMPLATES,
  DEPO_CHECKLIST_ITEMS,
  EXTERNAL_PORTALS,
  HIGHLIGHT_EXAMPLES,
  PPMC_PORTAL_URL,
  QME_CHECKLIST_ITEMS,
  SHIFT_SCHEDULE,
  SIBTF_CHECKLIST_ITEMS,
  SYSTEMS_MATRIX,
  WEEK1_CHECKLIST,
  WEEK2_CHECKLIST,
} from '../data/manualData';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildCompleteManualHtml(): string {
  const tocRows = CHAPTERS.map(
    (c) => `
      <tr>
        <td style="width:48px;font-weight:bold;color:#03456D;">${escapeHtml(c.number)}</td>
        <td style="font-weight:bold;color:#0F172A;">${escapeHtml(c.title)}</td>
        <td style="color:#475569;">${escapeHtml(c.group)}</td>
        <td style="color:#475569;">${escapeHtml(c.status)}</td>
      </tr>`
  ).join('');

  const shiftRows = SHIFT_SCHEDULE.map(
    (row) => `
      <tr>
        <td style="font-weight:bold;">${escapeHtml(row.day)}</td>
        <td>${escapeHtml(row.standard)}</td>
        <td>${escapeHtml(row.dst)}</td>
        <td>${escapeHtml(row.status)}</td>
      </tr>`
  ).join('');

  const portalRows = EXTERNAL_PORTALS.map(
    (p) => `
      <tr>
        <td style="font-weight:bold;">${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.stakeholder)}</td>
        <td>${escapeHtml(p.scope)}</td>
        <td><a href="${escapeHtml(p.url)}">${escapeHtml(p.url)}</a></td>
      </tr>`
  ).join('');

  const systemsRows = SYSTEMS_MATRIX.map(
    (s) => `
      <tr>
        <td style="font-weight:bold;">${escapeHtml(s.platform)}</td>
        <td>${escapeHtml(s.provider)}</td>
        <td>${escapeHtml(s.purpose)}</td>
      </tr>`
  ).join('');

  const templateBlocks = COPY_TEMPLATES.map(
    (t) => `
      <div class="box">
        <p style="margin:0 0 4px 0;"><strong>${escapeHtml(t.label)}</strong> &mdash; <em>${escapeHtml(t.platform)}</em></p>
        <p style="margin:0 0 8px 0;font-size:9.5pt;color:#475569;">When to use: ${escapeHtml(t.whenToUse)}</p>
        ${t.subject ? `<p style="margin:0 0 6px 0;font-size:9.5pt;"><strong>Subject:</strong> ${escapeHtml(t.subject)}</p>` : ''}
        <pre class="codeblock">${escapeHtml(t.body)}</pre>
      </div>`
  ).join('');

  const highlightBlocks = HIGHLIGHT_EXAMPLES.map((ex) => {
    const renderedSentence = ex.segments
      .map((seg) =>
        seg.highlight
          ? `<strong><u>${escapeHtml(seg.text)}</u></strong>`
          : escapeHtml(seg.text)
      )
      .join('');
    const points = ex.teachingPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('');
    return `
      <div class="box">
        <p style="margin:0 0 4px 0;"><strong>${escapeHtml(ex.specialty)} &mdash; ${escapeHtml(ex.title)}</strong></p>
        <p style="margin:0 0 8px 0;font-size:9.5pt;color:#475569;">${escapeHtml(ex.context)}</p>
        <p style="margin:0 0 8px 0;padding:8px 10px;background:#F8FAFC;border:1px solid #CBD5E1;">${renderedSentence}</p>
        <p style="margin:0 0 4px 0;font-size:9.5pt;"><strong>Key Teaching Points:</strong></p>
        <ul style="margin:0 0 6px 18px;">${points}</ul>
        <p style="margin:0;font-size:9.5pt;color:#92400E;"><strong>Avoid:</strong> ${escapeHtml(ex.commonMistake)}</p>
      </div>`;
  }).join('');

  const checklistToHtml = (items: string[]) =>
    `<ul style="list-style-type:none;padding-left:0;margin:6px 0 12px 0;">${items
      .map((item) => `<li style="margin-bottom:4px;">&#9744; ${escapeHtml(item)}</li>`)
      .join('')}</ul>`;

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>Oceans BOS Diver Manual — Dr. Sameer Gupta, MD (Sniffles &amp; Itch)</title>
  <style>
    @page { size: letter; margin: 0.75in; }
    body {
      font-family: Calibri, Arial, Helvetica, sans-serif;
      font-size: 10.5pt;
      line-height: 1.45;
      color: #0F172A;
    }
    h1 {
      font-size: 20pt;
      color: #03456D;
      margin: 0 0 6px 0;
    }
    h2 {
      font-size: 14pt;
      color: #03456D;
      border-bottom: 1.5px solid #03456D;
      padding-bottom: 4px;
      margin: 22px 0 10px 0;
      page-break-after: avoid;
    }
    h3 {
      font-size: 11.5pt;
      color: #0F172A;
      margin: 14px 0 6px 0;
      page-break-after: avoid;
    }
    p { margin: 0 0 8px 0; }
    ul, ol { margin: 4px 0 10px 20px; }
    li { margin-bottom: 3px; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 14px 0;
      font-size: 9.5pt;
      table-layout: fixed;
    }
    thead {
      display: table-header-group;
    }
    tr {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    th {
      background: #03456D;
      color: #FFFFFF;
      text-align: left;
      padding: 6px 8px;
      border: 1px solid #03456D;
      word-wrap: break-word;
    }
    td {
      padding: 6px 8px;
      border: 1px solid #CBD5E1;
      vertical-align: top;
      word-wrap: break-word;
      overflow-wrap: anywhere;
    }
    .cover {
      border: 1px solid #CBD5E1;
      background: #F8FAFC;
      padding: 16px 20px;
      margin-bottom: 16px;
      page-break-inside: avoid;
    }
    .alert-yellow {
      background: #FEF9C3;
      border: 1.5px solid #CA8A04;
      padding: 10px 14px;
      margin: 10px 0 14px 0;
      page-break-inside: avoid;
    }
    .box {
      border: 1px solid #CBD5E1;
      background: #FFFFFF;
      padding: 10px 12px;
      margin: 8px 0 12px 0;
      page-break-inside: avoid;
    }
    .codeblock {
      font-family: Consolas, 'Courier New', monospace;
      font-size: 9pt;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      padding: 8px 10px;
      white-space: pre-wrap;
      margin: 0;
    }
    .chapter-break {
      page-break-before: always;
    }
    .muted { color: #475569; font-size: 9.5pt; }
  </style>
</head>
<body>
  <div class="cover">
    <p style="font-size:9pt;font-weight:bold;letter-spacing:0.08em;text-transform:uppercase;color:#03456D;margin-bottom:4px;">Oceans Dive Manual v5 &middot; Business Operations Specialist (BOS) Track</p>
    <h1>Oceans BOS Diver Manual &mdash; Dr. Sameer Gupta, MD</h1>
    <p style="font-size:11pt;color:#334155;margin-bottom:10px;">Clinical Medical-Legal Operations &amp; Standard Operating Procedures &middot; Sniffles &amp; Itch (Temecula, CA)</p>
    <table>
      <tr>
        <td><strong>Role Title</strong><br/>Lead Specialist, Business Operations (Medical Writer / Clinical Analyst)</td>
        <td><strong>Client &amp; Practice</strong><br/>Dr. Sameer Gupta, MD &mdash; Sniffles &amp; Itch</td>
        <td><strong>Oceans Pod Leader</strong><br/>Rilwan (BOS Track; AOS Excluded)</td>
        <td><strong>Confidentiality</strong><br/>Zero-PHI De-Identified Edition</td>
      </tr>
    </table>
    <p class="muted" style="margin:0;">
      Primary Case Tracker: <a href="${escapeHtml(CASE_TRACKER_URL)}">${escapeHtml(CASE_TRACKER_URL)}</a> &nbsp;|&nbsp;
      PPMC Files Portal: <a href="${escapeHtml(PPMC_PORTAL_URL)}">PPMC Portal Link</a>
    </p>
  </div>

  <h2>Table of Contents (12 Chapters)</h2>
  <table>
    <thead>
      <tr><th>No.</th><th>Chapter</th><th>Track</th><th>Status</th></tr>
    </thead>
    <tbody>${tocRows}</tbody>
  </table>

  <!-- CHAPTER 01 -->
  <div class="chapter-break"></div>
  <h2>Chapter 01 &mdash; Introduction &amp; Role Scope</h2>
  <p>This manual is built exclusively on the <strong>Oceans Business Operations Specialist (BOS)</strong> track (AOS sections intentionally excluded). The Diver functions as a <strong>Medical Writer / Clinical Analyst</strong> supporting Dr. Sameer Gupta&rsquo;s California Workers&rsquo; Compensation medical-legal evaluation practice.</p>
  <h3>Core Operational Scope</h3>
  <ul>
    <li>Independently review large volumes of medical records (often hundreds to thousands of pages) alongside stakeholder cover letters, prior evaluations, and deposition transcripts.</li>
    <li>Prepare preliminary and finalized medical-legal drafts for <strong>QME</strong>, <strong>AME</strong>, <strong>SIBTF</strong>, <strong>Supplemental</strong>, and <strong>Deposition Prelim</strong> assignments.</li>
    <li>Apply AMA Guides 5th Edition impairment standards, evidence-based medical reasoning (PubMed), and strict bold + underline clinical record highlighting.</li>
    <li>Maintain proactive case tracking (Medical-Legal Case Tracker &amp; Evaluation Database backup), sequential local applicant folders, and direct stakeholder follow-up for missing records.</li>
  </ul>
  <h3>Confirmed Non-Applicable Duties</h3>
  <ul>
    <li>No recruiting, hiring, or HR management responsibilities.</li>
    <li>No billing, invoicing, payment collection, cancellation fees, or no-show fee follow-up (managed by stakeholders and physician&rsquo;s separate administrative staff).</li>
    <li>No formal quarterly KPIs, report quotas, or fixed weekly/monthly administrative meetings.</li>
    <li>No clinical clinic scheduling, reception, or non-medical-legal patient care duties.</li>
  </ul>

  <!-- CHAPTER 02 -->
  <div class="chapter-break"></div>
  <h2>Chapter 02 &mdash; Client, Practice &amp; Stakeholders</h2>
  <p><strong>Practice:</strong> Sniffles &amp; Itch (41715 Winchester Rd, Suite 206, Temecula, CA 92590; <a href="https://snifflesanditch.com/">snifflesanditch.com</a>). Clinical practice focuses on Allergy &amp; Immunology; medical-legal consulting spans <strong>Internal Medicine</strong> QME, AME, IME, SIBTF, and Supplemental evaluations across California.</p>
  <p><strong>Physician:</strong> Dr. Sameer Gupta, MD &mdash; Northwestern University medical training; Scripps Clinic / Kaiser Permanente clinical background; board-certified in Internal Medicine and Allergy &amp; Immunology.</p>
  <h3>External Stakeholders &amp; Portals</h3>
  <table>
    <thead>
      <tr><th>Portal / Platform</th><th>Stakeholder</th><th>Operational Scope</th><th>Direct URL</th></tr>
    </thead>
    <tbody>${portalRows}</tbody>
  </table>
  <p><strong>Communication Model:</strong> Open, direct communication with Arrowhead, PPMC, and OrganizeMed coordinators (e.g., requesting missing records, histories, cover letters, transcripts, or clarifying misaddressed requests). Dr. Gupta handles formal physician-level clinical disputes and final report submission.</p>

  <!-- CHAPTER 03 -->
  <div class="chapter-break"></div>
  <h2>Chapter 03 &mdash; Management, Autonomy &amp; Implemented Initiatives</h2>
  <h3>Clinical Autonomy &amp; Decision Rights</h3>
  <ul>
    <li><strong>Diver Autonomy:</strong> Independently analyzes records, formulates preliminary and draft opinions on diagnoses, causation, P&amp;S/MMI, AMA impairment, apportionment, work restrictions, and future medical care, and initiates record follow-ups with stakeholders.</li>
    <li><strong>Physician Final Authority:</strong> Dr. Gupta holds sole authority to approve, revise, sign, and submit any finalized medical-legal report externally. The Diver never submits reports directly to attorneys or stakeholders unless explicitly instructed.</li>
    <li><strong>Delegation Boundaries:</strong> Diver owns clinical record analysis, drafting, and clinical record follow-up; separate administrative/billing teams own billing, fee disputes, and routine front-desk scheduling.</li>
  </ul>
  <h3>Priority Triage &amp; Escalation</h3>
  <ol>
    <li><strong>Urgent Deadlines &amp; Upcoming Scheduled Evaluations</strong> (QME/AME prelims and Deposition prelims prior to scheduled date).</li>
    <li><strong>Post-Appointment Finalizations</strong> (within statutory California timelines, buffered 1&ndash;2 months proactively).</li>
    <li><strong>Supplemental Reports</strong> (prioritized by due date; escalate red-flagged ISSUES immediately).</li>
    <li><strong>Escalation Path:</strong> Clinical ambiguities, conflicting prior opinions, or critical blockers &rarr; Dr. Gupta (Gmail or Quo if urgent). HR/leave/IT/VPN/Quo issues &rarr; Pod Leader Rilwan / Oceans IT.</li>
  </ol>
  <h3>Observed Opportunities &mdash; Implemented Diver Initiatives</h3>
  <table>
    <thead>
      <tr><th>Initiative</th><th>Operational Problem Solved</th><th>Current Status</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Medical-Legal Case Tracker</strong></td>
        <td>Replaced manual scanning with real-time deadline visibility, status distribution, and historical tracking (<a href="${escapeHtml(CASE_TRACKER_URL)}">Case Tracker</a>).</td>
        <td>Active Primary Tracker</td>
      </tr>
      <tr>
        <td><strong>Google Sheets Evaluation DB &amp; Legacy Apps Script</strong></td>
        <td>Maintained as a shared backup tracker with Dr. Gupta; historical Apps Script automated Drive folders and Calendar Event IDs before shifting to local-only security.</td>
        <td>Active Backup (Apps Script Retired)</td>
      </tr>
      <tr>
        <td><strong>3-Color Status System (Green / Yellow / Red ISSUES)</strong></td>
        <td>Eliminated ambiguity between completed cases, prelims awaiting appointments, and critical blockers requiring external resolution.</td>
        <td>Standardized</td>
      </tr>
      <tr>
        <td><strong>Sequential Local Folder Naming (1, 2, 3)</strong></td>
        <td>Separates repeated referrals for the same applicant without overwriting prior records or reports.</td>
        <td>Standardized</td>
      </tr>
      <tr>
        <td><strong>Local Categorized Reference Library</strong></td>
        <td>8 report-type folders and 8 specialty folders storing Dr. Gupta&rsquo;s finalized style preferences for faster onboarding and calibration.</td>
        <td>Active Reference Archive</td>
      </tr>
    </tbody>
  </table>

  <!-- CHAPTER 04 -->
  <div class="chapter-break"></div>
  <h2>Chapter 04 &mdash; Communication &amp; Copyable Templates</h2>
  <p><strong>Channel Routing:</strong> Use <strong>Quo</strong> exclusively for shift clock-in/clock-out, quick texts, and urgent calls. Use <strong>Client Gmail</strong> for all report submissions, clinical summaries, leave approvals, and stakeholder correspondence. Use <strong>Google Meet</strong> for live collaborative edits. Use <strong>Oceans Gmail</strong> for HR and Pod Leader Rilwan.</p>
  ${templateBlocks}

  <!-- CHAPTER 05 -->
  <div class="chapter-break"></div>
  <h2>Chapter 05 &mdash; Schedule, Daily Routine &amp; Leave Protocol</h2>
  <h3>Weekly Synchronous Schedule (Sri Lanka Standard Time / SLST, UTC+5:30 &mdash; 40 hrs/week)</h3>
  <table>
    <thead>
      <tr><th>Day</th><th>US Standard Time (Nov&ndash;Mar)</th><th>US Daylight Saving (Mar&ndash;Nov)</th><th>Status</th></tr>
    </thead>
    <tbody>${shiftRows}</tbody>
  </table>
  <h3>12-Step Daily Shift Sequence</h3>
  <ol>
    <li>Connect Check Point SASE VPN and open Client Gmail, Google Calendar, Medical-Legal Case Tracker, and Quo.</li>
    <li>Send <strong>Quo Clock-In</strong> update (general categories if multiple cases; specific applicant names if 1&ndash;2 cases).</li>
    <li>Audit Client Gmail for new assignments, physician feedback, revision requests, cancellations, and stakeholder replies.</li>
    <li>Cross-check Google Calendar against Arrowhead, PPMC, and OrganizeMed schedules for upcoming appointments or cancellations.</li>
    <li>Download new record packets locally into sequential applicant folders on the Oceans laptop.</li>
    <li>Check pending/upcoming appointments for missing ROR, cover letters, histories, or transcripts; send consolidated follow-up emails.</li>
    <li>Execute priority clinical drafting (upcoming QME/AME/Depo prelims first, then post-exam finalizations and supplementals).</li>
    <li>Apply mandatory bold + underline highlighting across both supporting excerpts and Review of Records.</li>
    <li>Perform quality audit (EAMS check, cover letter screenshots, Word comments review, zero contradictions).</li>
    <li>Email completed drafts to Dr. Gupta with concise point-wise clinical summaries.</li>
    <li>Update Case Tracker, backup Evaluation Database, and local folder status color immediately upon emailing Dr. Gupta.</li>
    <li>Send <strong>Quo Clock-Out</strong> summary listing every applicant worked on, report type, and exact status.</li>
  </ol>
  <h3>Appointment Cancellations &amp; Rescheduling SOP</h3>
  <ul>
    <li>Check cancellation notices in Gmail and update Google Calendar + Case Tracker promptly.</li>
    <li>If a preliminary report was already drafted, retain the local folder and mark status clearly so work is reused seamlessly upon rescheduling.</li>
    <li><strong>Zero Billing Involvement:</strong> Never process, dispute, or inquire about cancellation or no-show fees.</li>
  </ul>
  <h3>5-Step MIHCM Leave Protocol</h3>
  <ol>
    <li>Email Dr. Gupta on Client Gmail requesting proposed leave dates.</li>
    <li>Receive written approval from Dr. Gupta and capture a clean screenshot.</li>
    <li>Send the approval screenshot to Pod Leader Rilwan via Oceans Gmail.</li>
    <li>Submit the formal leave request in the Oceans <strong>MIHCM</strong> platform.</li>
    <li>Clear or buffer upcoming deadlines prior to departure.</li>
  </ol>

  <!-- CHAPTER 06 -->
  <div class="chapter-break"></div>
  <h2>Chapter 06 &mdash; Systems, Portals &amp; Data Confidentiality</h2>
  <h3>Systems &amp; Access Matrix</h3>
  <table>
    <thead>
      <tr><th>Platform / Tool</th><th>Provided By</th><th>Primary Operational Purpose</th></tr>
    </thead>
    <tbody>${systemsRows}</tbody>
  </table>
  <h3>Strict Confidentiality &amp; Zero-PHI Guardrails</h3>
  <ul>
    <li>Store all applicant records, screenshots, templates, and Word reports <strong>exclusively on the Oceans-provided laptop</strong>.</li>
    <li>Never use personal devices, personal cloud storage, USB drives, or unapproved third-party online PDF converters/editors.</li>
    <li>Use local <strong>Apple Preview</strong> (or approved local PDF software) and local <strong>Microsoft Word</strong> for all PHI handling.</li>
    <li><strong>Zero-PHI Rule:</strong> Never upload, paste, or transmit Protected Health Information (applicant names, DOBs, SSNs, WCAB/ADJ numbers, or raw medical records) into unauthorized external tools.</li>
    <li>Google Apps Script automation (legacy Drive folder/Calendar linking) is retired for active PHI files; maintain local-only storage on the Oceans laptop.</li>
  </ul>

  <!-- CHAPTER 07 -->
  <div class="chapter-break"></div>
  <h2>Chapter 07 &mdash; First Two Weeks &amp; Onboarding Plan</h2>
  <p><strong>Learning Curve &amp; Feedback Retention Loop:</strong> Full fluency across Dr. Gupta&rsquo;s clinical voice, AMA Guides applications, and recurring preferences typically takes <strong>2&ndash;3 months</strong>. Whenever Dr. Gupta requests edits or phrasing adjustments, the Diver personally executes the edits (and archives the preference locally) so every revision permanently sharpens future drafts.</p>
  <h3>Week 1 Onboarding Checklist</h3>
  ${checklistToHtml(WEEK1_CHECKLIST)}
  <h3>Week 2 Onboarding Checklist</h3>
  ${checklistToHtml(WEEK2_CHECKLIST)}
  <h3>Local Reference Library Structure</h3>
  <ul>
    <li><strong>8 Report Categories:</strong> Initial QME, Follow-Up QME, Initial AME, Follow-Up AME, Supplemental (Comprehensive/Partial/Direct), SIBTF, Deposition Prelim, and Sample Prescriptions/Requests.</li>
    <li><strong>8 Clinical Specialties:</strong> Cardiovascular/Hypertension, Endocrine/Diabetes, Gastroenterology/Upper GI, Pulmonary/Sleep, Nephrology/Renal, Hematology/Rheumatology, Neurology/Headache-Neuropathy, and Dermatology/Allergy.</li>
  </ul>

  <!-- CHAPTER 08 -->
  <div class="chapter-break"></div>
  <h2>Chapter 08 &mdash; SOP 01: Preparing SIBTF Reports</h2>
  <div class="alert-yellow">
    <strong>CRITICAL LEGISLATIVE UPDATE (JULY 2026):</strong> California legislation effective July 2026 altered SIBTF qualification thresholds. As of December 2026, new SIBTF evaluations are <strong>temporarily paused</strong> (including OrganizeMed SIBTF volume) pending revised 2027 qualification guidelines. Verify current legislative status before completing the Initial SIBTF Summary on any new assignment.
  </div>
  <h3>3-Stage SIBTF Workflow</h3>
  <ol>
    <li><strong>Stage 1 &mdash; Intake &amp; Verification:</strong> Download packet, verify WCAB/ADJ number and exact DOI/CT on CA EAMS, insert clean EAMS screenshot, check Cover Letter for 35% threshold confirmation (insert screenshot under Question 2 if confirmed).</li>
    <li><strong>Stage 2 &mdash; Preliminary Report:</strong> Copy Complaints Secondary to Subsequent Industrial Injury and all Pre-Existing Conditions cleanly; match chronological supporting records verbatim; apply identical bold + underline highlighting in both Medical Records to Support and ROR (dates unhighlighted); defer out-of-specialty conditions. <strong>Do NOT add Work Restrictions or post-exam opinions in prelims.</strong></li>
    <li><strong>Stage 3 &mdash; Post-Evaluation Finalization:</strong> Complete Discussion, Causation, P&amp;S, AMA Impairment, Apportionment, Specialty Referrals, and definitive condition-specific Work Restrictions. Exclude unnecessary legacy sections (Conclusions, Summary of Work Restrictions, Overlap vs. CVC, Modern/Traditional Approach, Specific Cover Letter Answers) while preserving <strong>Reasons for Opinion</strong>.</li>
  </ol>
  <h3>SIBTF Quality Assurance Checklist</h3>
  ${checklistToHtml(SIBTF_CHECKLIST_ITEMS)}

  <!-- CHAPTER 09 -->
  <div class="chapter-break"></div>
  <h2>Chapter 09 &mdash; SOP 02: QME &amp; AME Evaluations (Initial &amp; Follow-Up)</h2>
  <p><strong>Core Rule:</strong> Initial QME and AME reports follow an identical 3-stage operational structure. Follow-Up Re-Evaluations additionally require chronological review of all prior reports/depositions and carrying forward Dr. Gupta&rsquo;s latest confirmed opinion sections while flagging any contradictions.</p>
  <h3>Initial Evaluation 3-Stage Workflow</h3>
  <ol>
    <li><strong>Stage 1 &mdash; Intake, EAMS &amp; Cover Letters:</strong> Collect raw records, hyperlinked PDF, editable ROR, AA &amp; DA cover letters, and panel letter. Verify WCAB/ADJ &amp; DOI on CA EAMS; embed EAMS screenshot plus relevant AA/DA cover letter screenshots.</li>
    <li><strong>Stage 2 &mdash; Preliminary Report (Pre-Appointment):</strong> Independently inspect raw medical records (never rely solely on ROR) to catch omitted internal medicine diagnoses. Update historian-provided ADLs (Pass 1) with supporting citations, remove negative Review of Systems (ROS) findings and empty headers, keep provisional diagnosis phrasing (e.g., &ldquo;Possible hypertension&rdquo;), add clear <strong>Word comments</strong> explaining all adjustments, apply bold + underline highlighting to ROR, email Dr. Gupta with &ldquo;Changes I made,&rdquo; and mark tracker <strong>Completed &ndash; Prelim (Yellow)</strong>.</li>
    <li><strong>Stage 3 &mdash; Post-Appointment Finalization:</strong> Incorporate Dr. Gupta&rsquo;s exam notes (Present Complaints, Pass 2 ADLs, Physical Exam vitals/findings), finalize diagnoses, causation, MMI/P&amp;S, AMA impairment, apportionment, work restrictions, future medical care, written record requests, and embedded diagnostic Prescriptions. <strong>Remove all preliminary Word comments</strong> and unused template brackets, email Dr. Gupta, and mark tracker <strong>Completed &ndash; Initial Evaluation (Green)</strong>.</li>
  </ol>
  <h3>Follow-Up (Re-Evaluation) 3-Stage Workflow (Verified)</h3>
  <ul>
    <li><strong>Stage 1 &amp; 2 (Carry Forward &amp; Prelim):</strong> Review all prior reports and deposition transcripts chronologically; carry forward all 7 confirmed opinion sections (Current Diagnoses, Causation, P&amp;S, Impairment, Apportionment, Work Restrictions, Future Medical Care) into the preliminary report; audit for internal contradictions; add newly received evidence &amp; Word comments; mark <strong>Completed &ndash; Prelim (Yellow)</strong>.</li>
    <li><strong>Stage 3 (Post-Exam Finalization):</strong> Update Current Diagnosis with exam findings, new evidence, and contributing factors (clarifying any unevaluated conditions); resolve any carried-forward P&amp;S/MMI wording contradictions and explicitly establish MMI as of re-evaluation date when instructed; update AMA Guides Impairment (exam + objective evidence + treatment history + table/class/WPI); review prior Apportionment % before updating reasoning; clarify internal-medicine Work Restrictions (deferring unrelated specialties) and update Future Medical Care; incorporate the complete <strong>combined AA + DA ROR</strong> preserving original cell-text verbatim; remove all Word comments; send one consolidated email; and mark <strong>Completed &ndash; F/U (Green)</strong>.</li>
    <li><strong>Supporting Published Medical Research:</strong> Where appropriate, incorporate relevant peer-reviewed published medical literature (e.g., via PubMed) to substantiate clinical reasoning, ensuring each citation directly supports the statement made and is accurately referenced.</li>
  </ul>
  <h3>Consolidated QME / AME Comparison (Initial vs. Follow-Up)</h3>
  <table>
    <thead>
      <tr><th>Workflow Step</th><th>Initial QME / AME</th><th>Follow-Up (Re-Evaluation)</th></tr>
    </thead>
    <tbody>
      <tr><td>Review cover letters &amp; raw records / ROR</td><td>Required</td><td>Required (incl. combined AA + DA ROR)</td></tr>
      <tr><td>Review previous evaluator reports &amp; interval history</td><td>Where available / applicable</td><td>Essential / Required</td></tr>
      <tr><td>Current Diagnosis &amp; prior medical-legal opinions</td><td>Develop from baseline; leave opinion templates</td><td>Carry forward 7 prior sections, audit &amp; update</td></tr>
      <tr><td>Supporting screenshots &amp; published literature</td><td>As applicable / where relevant</td><td>As applicable / where relevant</td></tr>
      <tr><td>Post-appointment finalization</td><td>Based on evaluation findings</td><td>Based on evaluation + previous opinions</td></tr>
      <tr><td>Preliminary / Final tracker status</td><td>Yellow: Completed &ndash; Prelim &rarr; Green: Completed &ndash; Initial Evaluation</td><td>Yellow: Completed &ndash; Prelim &rarr; Green: Completed &ndash; F/U</td></tr>
    </tbody>
  </table>
  <h3>QME &amp; AME Quality Assurance Checklist</h3>
  ${checklistToHtml(QME_CHECKLIST_ITEMS)}

  <!-- CHAPTER 10 -->
  <div class="chapter-break"></div>
  <h2>Chapter 10 &mdash; SOP 03: Supplemental Reports &amp; Prescriptions</h2>
  <h3>3 Supplemental Archetypes (Diver Format Discretion)</h3>
  <table>
    <thead>
      <tr><th>Archetype</th><th>When to Select</th><th>Structure</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. Comprehensive Supplemental</strong></td>
        <td>Extensive new records altering multiple diagnoses, MMI, impairment, or apportionment.</td>
        <td>Full updated diagnosis, causation, P&amp;S, impairment, apportionment, work restrictions, FMC, and highlighted ROR.</td>
      </tr>
      <tr>
        <td><strong>2. Partial / Targeted Supplemental</strong></td>
        <td>New records or narrow questions affect specific conditions while prior opinions remain unchanged.</td>
        <td>Targeted updates for affected conditions + explicit confirmation that unchanged prior opinions stand.</td>
      </tr>
      <tr>
        <td><strong>3. Direct-Response Supplemental</strong></td>
        <td>Attorney cover letter poses focused clarifying questions with minimal or no new clinical records.</td>
        <td>Point-by-point direct answers citing prior reports/pages concisely without unnecessary bulk.</td>
      </tr>
    </tbody>
  </table>
  <h3>Arrowhead vs. PPMC Baselines &amp; Raw-Record Audit</h3>
  <ul>
    <li><strong>Arrowhead:</strong> Usually supplies structured supplemental templates and archived files in ShareFile.</li>
    <li><strong>PPMC:</strong> Often requires retrieving prior billed reports from the PPMC Files Portal (<a href="${escapeHtml(PPMC_PORTAL_URL)}">PPMC Portal</a>) to establish baseline formatting and prior opinions.</li>
    <li><strong>Mandatory Raw-Record Audit:</strong> Always cross-check raw records against the provided chronology/ROR to catch omitted labs, imaging, or subtle findings (e.g., distal neuropathy, elevated HbA1c, endoscopy biopsy vs. visual findings).</li>
  </ul>
  <h3>General Practice: Prescriptions vs. Written Record Requests</h3>
  <table>
    <thead>
      <tr><th>Item Type</th><th>Typical Prescription Usage</th><th>Recommended Handling</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Diagnostic Tests &amp; Labs</strong> (e.g., Echocardiogram, HbA1c, PFTs, EGD, EMG/NCS, Sleep Study)</td>
        <td><strong>YES &mdash; Embed Prescription</strong></td>
        <td>Include clean In-Report Prescription block naming exact diagnostic tests requested.</td>
      </tr>
      <tr>
        <td><strong>Historical Medical Records / Charts / Transcripts</strong></td>
        <td><strong>Typically Written (Prescription Optional)</strong></td>
        <td>Usually placed in a <strong>Written Request for Medical Records</strong> section inside the report body, though a prescription can occasionally be used when appropriate.</td>
      </tr>
    </tbody>
  </table>
  <div class="box">
    <p style="margin:0 0 6px 0;"><strong>In-Report Prescription Specimen (Typically Investigations)</strong></p>
    <p style="margin:0;font-size:9.5pt;"><strong>SNIFFLES &amp; ITCH &mdash; SAMEER GUPTA, MD</strong> &nbsp;|&nbsp; 41715 Winchester Rd, Ste 206, Temecula, CA 92590<br/>
    <strong>Patient:</strong> [Applicant Name] &nbsp;|&nbsp; <strong>DOB:</strong> [MM/DD/YYYY] &nbsp;|&nbsp; <strong>Date:</strong> [MM/DD/YYYY]<br/>
    <strong>Rx / Diagnostic Orders:</strong><br/>
    1. Transthoracic Echocardiogram (TTE) &mdash; evaluate left ventricular hypertrophy / hypertensive heart disease.<br/>
    2. Comprehensive Metabolic Panel, Lipid Panel, and Hemoglobin A1c.<br/>
    <em>Physician Signature:</em> Sameer Gupta, MD (QME / AME &mdash; Internal Medicine)</p>
  </div>
  <h3>Universal Supplemental Execution Steps</h3>
  <ol>
    <li>Log assignment in Case Tracker and create sequential local folder.</li>
    <li>Verify cover letter is addressed to Dr. Gupta and cites records actually included (flag <strong>Red &ndash; ISSUES</strong> if misaddressed or missing critical referenced transcripts/records).</li>
    <li>Retrieve prior QME/AME/Supplemental baseline reports and verify all previous opinions.</li>
    <li>Audit raw records independently alongside the editable ROR.</li>
    <li>Select optimal archetype (Comprehensive, Partial, or Direct-Response).</li>
    <li>Update diagnoses, supporting excerpts (bold + underline, dates unhighlighted), and clinical reasoning.</li>
    <li>Address every attorney question explicitly and accurately.</li>
    <li>Generally use diagnostic Prescriptions for investigations and Written Record Requests for historical records (though record requests may occasionally be placed on a prescription when appropriate).</li>
    <li>Audit for internal consistency, email Dr. Gupta with point-wise summary, and mark <strong>Completed (Green)</strong>.</li>
  </ol>

  <!-- CHAPTER 11 -->
  <div class="chapter-break"></div>
  <h2>Chapter 11 &mdash; SOP 04: Deposition Preliminary Preparation Briefs</h2>
  <p><strong>Purpose:</strong> An internal clinical briefing document prepared ahead of Dr. Gupta&rsquo;s scheduled deposition. <strong>Zero post-deposition report duties</strong> unless a separate supplemental request arrives later.</p>
  <h3>Flexible 9-Section Brief Architecture</h3>
  <ol>
    <li><strong>Case &amp; Deposition Overview Table:</strong> Applicant identifiers, DOI/CT, WCAB/ADJ, stakeholder, attorneys, deposition date, and full list of prior reports/depositions reviewed.</li>
    <li><strong>Point-Wise Case Summary:</strong> High-level narrative explaining how and why Dr. Gupta&rsquo;s opinions evolved across reports.</li>
    <li><strong>Prior Attorney Questions Audit:</strong> Matrix classifying every prior question as <em>Fully Answered</em>, <em>Partially Answered</em>, <em>Unanswered</em>, or <em>Deferred</em>.</li>
    <li><strong>Report &amp; Deposition Chronology:</strong> Timeline differentiating original vs. amended supplementals and prior deposition transcripts separately.</li>
    <li><strong>Detailed Report-by-Report Breakdown:</strong> Concise clinical takeaways with a mandatory <strong>&ldquo;Important Development&rdquo;</strong> conclusion under every report/transcript entry.</li>
    <li><strong>Current Confirmed Opinion Matrix (Page-Traceable):</strong> Exact current stance per condition (Causation, MMI, Impairment, Apportionment, Work Restrictions, FMC) with report + exact page citation; unchanged issues trace back to the report that last explicitly addressed them.</li>
    <li><strong>Key Objective Medical Chronology:</strong> Tailored to disputed parameters (e.g., longitudinal BP readings, HbA1c trends, EGD/biopsy dates, medication history).</li>
    <li><strong>Temporary Disability &amp; Work Status Summary:</strong> Clearly separates Dr. Gupta&rsquo;s work restrictions from other specialists&rsquo; opinions.</li>
    <li><strong>One-Page Quick-Reference Sheet (+ Optional Anticipated Questions):</strong> Rapid-retrieval cheat sheet for live testimony plus optional Anticipated Questions when notable discrepancies exist.</li>
  </ol>
  <h3>Deposition Brief Quality Assurance Checklist</h3>
  ${checklistToHtml(DEPO_CHECKLIST_ITEMS)}

  <!-- CHAPTER 12 -->
  <div class="chapter-break"></div>
  <h2>Chapter 12 &mdash; Highlighting Lab, 3-Color Tracker, Folders &amp; Calendar SOP</h2>
  <h3>Clinical Bold + Underline Highlighting Rules</h3>
  <ul>
    <li>Use <strong>Bold + Underline</strong> strictly on clinically relevant objective findings, diagnoses, causal exposures, and targeted medications.</li>
    <li>Never highlight entry dates; preserve exact verbatim wording of original records.</li>
    <li>Apply identical formatting in both <em>Medical Records to Support</em> and the full <em>Review of Records</em>.</li>
  </ul>
  ${highlightBlocks}
  <h3>Confirmed 3-Color Status System (Tracker &amp; Local Folders)</h3>
  <table>
    <thead>
      <tr><th>Color</th><th>Status Labels</th><th>Exact Meaning &amp; Trigger</th></tr>
    </thead>
    <tbody>
      <tr>
        <td style="background:#DCFCE7;font-weight:bold;color:#166534;">GREEN</td>
        <td>Completed &middot; Completed &ndash; Initial Evaluation &middot; Completed &ndash; F/U &middot; Completed &ndash; Deposition Prelim</td>
        <td><strong>&ldquo;Green on Send&rdquo; Rule:</strong> Applied immediately once the finalized report or deposition brief is emailed to Dr. Gupta.</td>
      </tr>
      <tr>
        <td style="background:#FEF9C3;font-weight:bold;color:#854D0E;">YELLOW</td>
        <td>Completed &ndash; Prelim &middot; Pending &middot; Completed with request for records</td>
        <td>Prelim submitted awaiting scheduled exam date, or assignment pending routine non-critical records.</td>
      </tr>
      <tr>
        <td style="background:#FEE2E2;font-weight:bold;color:#991B1B;">RED</td>
        <td>ISSUES</td>
        <td>Critical blocker preventing completion (e.g., misaddressed supplemental, missing referenced deposition transcript, major discrepancy awaiting stakeholder resolution).</td>
      </tr>
    </tbody>
  </table>
  <h3>Sequential Local Folder Naming Convention</h3>
  <p>Maintain all files locally on the Oceans laptop using sequential folder naming whenever an applicant returns for subsequent evaluations or supplementals:</p>
  <ul>
    <li>First referral: <code>Applicant A</code></li>
    <li>Second referral / follow-up / supplemental: <code>Applicant A 2</code></li>
    <li>Third referral / deposition / supplemental: <code>Applicant A 3</code></li>
  </ul>
  <h3>10-Step Google Calendar Cross-Check SOP</h3>
  <ol>
    <li>Review Dr. Gupta&rsquo;s shared Google Calendar at the start of every shift.</li>
    <li>Compare scheduled QME, AME, SIBTF, and Deposition dates against Arrowhead, PPMC, and OrganizeMed portals.</li>
    <li>Verify every upcoming evaluation has a local folder and Case Tracker entry.</li>
    <li>Audit pre-appointment record completeness at least several days ahead of scheduled dates.</li>
    <li>Send consolidated missing-record emails by stakeholder when ROR, cover letters, or histories are absent.</li>
    <li>Ensure preliminary QME/AME reports and Deposition briefs are emailed to Dr. Gupta ahead of the scheduled date.</li>
    <li>Flag rescheduled or cancelled appointments promptly in Calendar and Case Tracker without altering historical folders.</li>
    <li>Track post-exam dates to trigger Stage 3 finalization promptly once Dr. Gupta provides exam notes.</li>
    <li>Maintain 1&ndash;2 month proactive deadline buffers on statutory turnaround dates.</li>
    <li>Confirm Evaluation Database backup stays aligned with the primary Medical-Legal Case Tracker.</li>
  </ol>

  <p class="muted" style="margin-top:24px;border-top:1px solid #CBD5E1;padding-top:8px;">
    End of Complete Manual &mdash; Oceans BOS Diver Manual (Dr. Sameer Gupta, MD &middot; Sniffles &amp; Itch) &middot; Zero-PHI De-Identified Reference Edition.
  </p>
</body>
</html>`;
}

export function downloadCompleteManualDoc(): void {
  const html = buildCompleteManualHtml();
  const blob = new Blob(['\ufeff', html], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Oceans-BOS-Diver-Manual-Dr-Sameer-Gupta.doc';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
