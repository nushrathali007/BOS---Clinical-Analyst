export type ChapterId =
  | 'overview'
  | 'client-practice'
  | 'management-escalation'
  | 'communication-templates'
  | 'logistics-schedule'
  | 'systems-security'
  | 'onboarding-first-two-weeks'
  | 'sibtf-sop'
  | 'qme-ame-sop'
  | 'supplemental-sop'
  | 'deposition-sop'
  | 'execution-highlighting';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  group: 'Foundation' | 'Operations & Logistics' | 'Clinical SOPs & Labs';
  summary: string;
  status: 'Verified' | 'Updated July 2026' | 'Includes Drafts';
}

export const PPMC_PORTAL_URL =
  'https://files.ppmcltd.com/HTCOMNET/Default.aspx?action=download&file=Dr.%20S%20Gupta%2FBilled%20Reports/Flores%2C%20Fernando%20QME%2010.17.26%20SG.pdf';

export const CASE_TRACKER_URL = 'https://candid-lolly-6afec9.netlify.app/#metrics';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'overview',
    number: '01',
    title: 'Introduction & Role Scope',
    shortTitle: 'Intro & Role Scope',
    group: 'Foundation',
    summary: 'Oceans Dive Manual v5 (BOS track), Lead Specialist profile, core duties, and manual governance.',
    status: 'Verified',
  },
  {
    id: 'client-practice',
    number: '02',
    title: 'Client, Practice & Stakeholders',
    shortTitle: 'Client & Stakeholders',
    group: 'Foundation',
    summary: 'Sniffles & Itch profile, Dr. Sameer Gupta credentials, Arrowhead, PPMC, OrganizeMed, and team matrix.',
    status: 'Verified',
  },
  {
    id: 'management-escalation',
    number: '03',
    title: 'Management, Autonomy & Implemented Initiatives',
    shortTitle: 'Management & Initiatives',
    group: 'Foundation',
    summary: 'Clinical autonomy, decision rights, delegation split, task triage, escalation, and completed operational initiatives.',
    status: 'Verified',
  },
  {
    id: 'communication-templates',
    number: '04',
    title: 'Communication & Copyable Templates',
    shortTitle: 'Comms & Templates',
    group: 'Operations & Logistics',
    summary: 'Channel routing, Quo shift updates, point-wise submission emails, QME/Depo prelims, and missing-record follow-ups.',
    status: 'Verified',
  },
  {
    id: 'logistics-schedule',
    number: '05',
    title: 'Schedule, Daily Routine & Leave Protocol',
    shortTitle: 'Schedule & Routine',
    group: 'Operations & Logistics',
    summary: 'Sri Lankan Time synchronous schedule (Standard vs. DST), 12-step daily shift routine, cancellations, and 5-step MIHCM leave.',
    status: 'Verified',
  },
  {
    id: 'systems-security',
    number: '06',
    title: 'Systems, Portals & Data Confidentiality',
    shortTitle: 'Systems & Security',
    group: 'Operations & Logistics',
    summary: 'Stakeholder portals, Case Tracker, Oceans-provisioned Quo & Check Point SASE VPN, local storage, and Zero-PHI rules.',
    status: 'Verified',
  },
  {
    id: 'onboarding-first-two-weeks',
    number: '07',
    title: 'First Two Weeks & Onboarding Plan',
    shortTitle: 'First Two Weeks',
    group: 'Operations & Logistics',
    summary: 'Learning timeline, feedback retention loop, interactive Week 1 & Week 2 checklists, and local reference library.',
    status: 'Verified',
  },
  {
    id: 'sibtf-sop',
    number: '08',
    title: 'SOP 01 — Preparing SIBTF Reports',
    shortTitle: 'SOP 01: SIBTF Reports',
    group: 'Clinical SOPs & Labs',
    summary: 'July 2026 legislative alert, 3-stage template-to-final workflow, EAMS & cover letter verification, and QA checklist.',
    status: 'Updated July 2026',
  },
  {
    id: 'qme-ame-sop',
    number: '09',
    title: 'SOP 02 — QME & AME Evaluations (Initial & Follow-Up)',
    shortTitle: 'SOP 02: QME & AME',
    group: 'Clinical SOPs & Labs',
    summary: 'Complete 3-stage Initial & Follow-Up QME/AME workflows, opinion carry-forward, published literature, combined ROR, and Word comments.',
    status: 'Includes Drafts',
  },
  {
    id: 'supplemental-sop',
    number: '10',
    title: 'SOP 03 — Supplemental Reports & Prescriptions',
    shortTitle: 'SOP 03: Supplementals',
    group: 'Clinical SOPs & Labs',
    summary: '3 supplemental archetypes, Diver format discretion, Arrowhead vs. PPMC baselines, raw-record audits, and prescription rules.',
    status: 'Verified',
  },
  {
    id: 'deposition-sop',
    number: '11',
    title: 'SOP 04 — Deposition Preliminary Briefs',
    shortTitle: 'SOP 04: Deposition Prelim',
    group: 'Clinical SOPs & Labs',
    summary: 'Flexible 9-section internal brief structure, opinion evolution matrix, page traceability, quick-reference sheet, and QA checklist.',
    status: 'Verified',
  },
  {
    id: 'execution-highlighting',
    number: '12',
    title: 'Highlighting Lab, Tracker, Folders & Calendar SOP',
    shortTitle: 'Lab, Tracker & Folders',
    group: 'Clinical SOPs & Labs',
    summary: 'Interactive Bold+Underline Lab, 3-color status system (Green/Yellow/Red ISSUES), sequential folder naming, and Calendar SOP.',
    status: 'Verified',
  },
];

export interface SearchableItem {
  id: string;
  chapterId: ChapterId;
  category: 'SOPs' | 'Templates' | 'Systems' | 'Foundation';
  title: string;
  excerpt: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchableItem[] = [
  {
    id: 's-role',
    chapterId: 'overview',
    category: 'Foundation',
    title: 'Role Overview — Lead Specialist, Business Operations (BOS)',
    excerpt: 'Medical Writer / Clinical Analyst reporting directly to Dr. Sameer Gupta, MD. Pod Leader: Rilwan. No recruiting, billing, or formal quotas.',
    keywords: 'oceans diver bos aos rilwan lead specialist medical writer clinical analyst responsibilities billing recruiting',
  },
  {
    id: 's-practice',
    chapterId: 'client-practice',
    category: 'Foundation',
    title: 'Sniffles & Itch & Dr. Sameer Gupta, MD Profile',
    excerpt: 'Temecula, CA practice (41715 Winchester Rd, Ste 206). Allergy & Immunology clinic; Internal Medicine QME, AME, IME, SIBTF, and Supplemental evaluations.',
    keywords: 'sniffles itch temecula northwestern scripps kaiser allergy immunology internal medicine qme ame ime',
  },
  {
    id: 's-stakeholders',
    chapterId: 'client-practice',
    category: 'Systems',
    title: 'External Stakeholders — Arrowhead, PPMC & OrganizeMed',
    excerpt: 'Arrowhead (Active), PPMC (Active), OrganizeMed (Temporarily Paused for SIBTF pending July 2026 legislative guidance). Open direct communication.',
    keywords: 'arrowhead ppmc organizemed stakeholder historian attorneys pod leader',
  },
  {
    id: 's-autonomy',
    chapterId: 'management-escalation',
    category: 'Foundation',
    title: 'Clinical Autonomy, Decision Rights & Delegation Split',
    excerpt: 'Diver independently drafts clinical opinions; Dr. Gupta has sole external submission authority. Distinguishes clinical vs. administrative duties.',
    keywords: 'autonomy decision rights causation impairment apportionment final audit submission delegation',
  },
  {
    id: 's-initiatives',
    chapterId: 'management-escalation',
    category: 'Foundation',
    title: 'Observed Opportunities — Implemented Diver Initiatives',
    excerpt: 'Dedicated Medical-Legal Case Tracker, historical Google Apps Script workspace sync, 3-color tagging, sequential folders, and reference archive.',
    keywords: 'observed opportunities implemented initiatives case tracker apps script automation dashboard metrics',
  },
  {
    id: 's-clockin',
    chapterId: 'communication-templates',
    category: 'Templates',
    title: 'Quo Clock-In & Clock-Out Daily Update Templates',
    excerpt: 'Sent via Quo only at shift start and end. General categories for multiple cases; specific applicant names when 1–2 cases or when clocking out.',
    keywords: 'quo clock in clock out shift login logout daily update template',
  },
  {
    id: 's-submission-emails',
    chapterId: 'communication-templates',
    category: 'Templates',
    title: 'Submission Emails — Supplemental, Initial QME, Follow-Up QME (Prelim & Final) & Deposition',
    excerpt: 'Point-wise Gmail templates for every report type including QME "Changes I made", Follow-Up prelim & consolidated finalization, and Deposition snapshots.',
    keywords: 'gmail email submission bullet points causation qme prelim follow up finalization research deposition changes i made',
  },
  {
    id: 's-missing-emails',
    chapterId: 'communication-templates',
    category: 'Templates',
    title: 'Stakeholder Follow-Up Emails (Missing Records, Transcripts & Misaddressed)',
    excerpt: 'Ready-to-copy templates for consolidated pre-appointment missing records, missing deposition transcripts, and misaddressed supplemental checks.',
    keywords: 'stakeholder email misaddressed supplemental missing records transcript history appointment reminder',
  },
  {
    id: 's-schedule',
    chapterId: 'logistics-schedule',
    category: 'Foundation',
    title: 'Working Schedule, 12-Step Daily Routine & Cancellations',
    excerpt: 'Thu–Mon 40 sync hrs/wk (IST Standard vs. DST), 12-step shift workflow, cancellation/reschedule handling (zero billing), and 5-step MIHCM leave.',
    keywords: 'schedule hours sri lanka dst daylight saving daily routine cancellation rescheduling billing leave mihcm rilwan',
  },
  {
    id: 's-portals',
    chapterId: 'systems-security',
    category: 'Systems',
    title: 'External Portals — Case Tracker, Arrowhead, PPMC, OrganizeMed, EAMS & PubMed',
    excerpt: 'Direct quick-access links to the Medical-Legal Case Tracker, Arrowhead ShareFile, PPMC Files, OrganizeMed Dashboard, CA EAMS, and PubMed.',
    keywords: 'portal url link tracker netlify sharefile ppmcltd organizemed eams dwc pubmed',
  },
  {
    id: 's-vpn-quo',
    chapterId: 'systems-security',
    category: 'Systems',
    title: 'Systems & Security (Quo & Check Point SASE VPN by Oceans, Zero-PHI)',
    excerpt: 'Both Quo and Check Point SASE VPN come from Oceans. Local-only Oceans laptop storage, no USB/cloud converters, strict Zero-PHI guardrail.',
    keywords: 'vpn check point sase quo gmail oceans laptop apple preview word ama guides confidentiality hipaa phi security',
  },
  {
    id: 's-onboarding',
    chapterId: 'onboarding-first-two-weeks',
    category: 'Foundation',
    title: 'First Two Weeks Onboarding Checklist & Reference Library',
    excerpt: '10-day structured handoff, 2–3 month physician feedback curve (Diver applies edits directly to retain preferences), Week 1 & 2 checklists.',
    keywords: 'onboarding first two weeks checklist training reference library learning curve feedback',
  },
  {
    id: 's-sibtf',
    chapterId: 'sibtf-sop',
    category: 'SOPs',
    title: 'SOP 01 — SIBTF Report Workflow & July 2026 Legislative Alert',
    excerpt: 'New SIBTF cases paused as of Dec 2026 pending 2027 qualification review. Full 3-stage template-to-final SOP, EAMS/cover letter checks, exclusions.',
    keywords: 'sibtf july 2026 legislative change pause warning 35% threshold prelim finalized work restrictions exclusions eams',
  },
  {
    id: 's-qme-ame',
    chapterId: 'qme-ame-sop',
    category: 'SOPs',
    title: 'SOP 02 — QME & AME Evaluations (Initial & Follow-Up 3-Stage)',
    excerpt: 'Verified 3-stage Initial and Follow-Up QME/AME workflows: opinion carry-forward, P&S contradiction resolution, published medical research, combined AA+DA ROR, ADLs, ROS cleanup, and Word comments.',
    keywords: 'qme ame initial follow up re-evaluation prelim finalized adl ros word comments physical exam vitals carry forward combined ror supporting research literature mmi apportionment',
  },
  {
    id: 's-supplemental',
    chapterId: 'supplemental-sop',
    category: 'SOPs',
    title: 'SOP 03 — Supplemental Reports, 3 Archetypes & Prescription Rules',
    excerpt: 'Comprehensive, Partial, and Direct-Response formats at Diver discretion. Arrowhead vs. PPMC templates, independent raw-record checks, prescriptions generally used for diagnostic investigations.',
    keywords: 'supplemental archetype comprehensive partial direct response attorney questions raw records prescription written request arrowhead ppmc',
  },
  {
    id: 's-deposition',
    chapterId: 'deposition-sop',
    category: 'SOPs',
    title: 'SOP 04 — Deposition Preliminary Preparation Brief (9-Section Format)',
    excerpt: 'Internal clinical prep brief tracing opinion evolution, attorney Q&A status, page references, work status, and quick-reference sheet. No post-depo report.',
    keywords: 'deposition prelim brief 9 sections opinion evolution chronology quick reference anticipated questions transcript',
  },
  {
    id: 's-highlighting-tracker',
    chapterId: 'execution-highlighting',
    category: 'SOPs',
    title: 'Highlighting Lab, 3-Color Tracker (Green/Yellow/Red ISSUES) & Sequential Folders',
    excerpt: 'Interactive Bold+Underline Lab, completion milestone rule (Green on email to Dr. Gupta, Red for ISSUES blockers), sequential folder naming (1, 2, 3), and Calendar SOP.',
    keywords: 'bold underline highlight hypertension diabetes neuropathy gastritis tracker green yellow red issues blocker folder naming calendar',
  },
];

export const EXTERNAL_PORTALS = [
  {
    name: 'Medical-Legal Case Tracker',
    stakeholder: 'Internal Diver Operations Hub',
    url: CASE_TRACKER_URL,
    website: CASE_TRACKER_URL,
    scope: 'Primary visual tracker for deadlines, case statuses, history & analytics',
    status: 'Primary Tracker' as const,
    vpnNote: 'Google Sheets Evaluation Database maintained as backup',
  },
  {
    name: 'Arrowhead ShareFile',
    stakeholder: 'Arrowhead Evaluation Services',
    url: 'https://arrowheadeval.sharefile.com/',
    website: 'https://arrowheadeval.com/',
    scope: 'QME, Supplemental, SIBTF records, templates, schedules & archives',
    status: 'Active' as const,
    vpnNote: 'Check Point SASE VPN may be required',
  },
  {
    name: 'PPMC Files Portal',
    stakeholder: 'Premier Physicians Management Company',
    url: PPMC_PORTAL_URL,
    website: 'https://ppmcltd.com/',
    scope: 'QME, Supplemental, archived reports & occasional SIBTF files',
    status: 'Active' as const,
    vpnNote: 'Check Point SASE VPN may be required',
  },
  {
    name: 'OrganizeMed Dashboard',
    stakeholder: 'OrganizeMed',
    url: 'https://doctor.organizemed.com/app/dashboard',
    website: 'https://doctor.organizemed.com/app/dashboard',
    scope: 'Primarily SIBTF assignments & historical records',
    status: 'Paused (SIBTF)' as const,
    vpnNote: 'New SIBTF cases paused pending July 2026 guidance',
  },
  {
    name: 'California EAMS Search',
    stakeholder: 'CA Dept. of Industrial Relations (DWC)',
    url: 'https://eams.dwc.ca.gov/WebEnhancement/RequesterInformationCaptureScreen.jsp',
    website: 'https://eams.dwc.ca.gov/WebEnhancement/RequesterInformationCaptureScreen.jsp',
    scope: 'WCAB/ADJ number lookup, DOI & CT period verification',
    status: 'Public Portal' as const,
    vpnNote: 'Capture clean screenshot for SIBTF & QME/AME reports',
  },
  {
    name: 'PubMed Literature Search',
    stakeholder: 'National Library of Medicine (NIH)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/',
    website: 'https://pubmed.ncbi.nlm.nih.gov/',
    scope: 'Peer-reviewed medical studies supporting causation & opinions',
    status: 'Public Portal' as const,
    vpnNote: 'Primary clinical evidence reference',
  },
];

export interface CopyTemplate {
  id: string;
  label: string;
  platform: 'Quo Only' | 'Client Gmail' | 'Stakeholder Gmail';
  whenToUse: string;
  subject?: string;
  body: string;
}

export const COPY_TEMPLATES: CopyTemplate[] = [
  {
    id: 'quo-clock-in-multi',
    label: 'Quo Clock-In (Multiple Cases)',
    platform: 'Quo Only',
    whenToUse: 'Beginning of shift when several reports are pending — list report categories rather than individual names.',
    body: `Hi Dr. Sameer,

Logging in.

Today, I will be working on:
- Pending supplemental reports.
- Pending QME preliminary reports.
- Outstanding AME reports.`,
  },
  {
    id: 'quo-clock-in-few',
    label: 'Quo Clock-In (1–2 Specific Cases)',
    platform: 'Quo Only',
    whenToUse: 'Beginning of shift when only one or two specific evaluations are on the docket.',
    body: `Hi Dr. Sameer,

Logging in.

Today, I will be working on:
- [Applicant A] – Supplemental report.
- [Applicant B] – QME preliminary report.`,
  },
  {
    id: 'quo-clock-out',
    label: 'Quo Clock-Out (End of Shift)',
    platform: 'Quo Only',
    whenToUse: 'End of every shift — list every applicant worked on and specify report type and progress.',
    body: `Hi Dr. Sameer,

Logging out.

Worked on the following today:
- [Applicant A] – Supplemental report (completed & emailed).
- [Applicant B] – QME preliminary report (completed & emailed).
- [Applicant C] – Supplemental report (in progress — reviewing ROR).
- [Applicant D] – Deposition prelim (completed & emailed).`,
  },
  {
    id: 'gmail-qme-initial-prelim',
    label: 'Initial QME / AME Prelim Submission',
    platform: 'Client Gmail',
    whenToUse: 'Sending an initial QME/AME preliminary report before the appointment — summarizes every adjustment and Word comment made.',
    subject: '[Applicant Name] – QME – Prelim',
    body: `Hi Dr. Sameer,

Please find attached the QME preliminary report.

Changes I made:
- Attached EAMS screenshot.
- Attached CL screenshots (AA & DA).
- Removed negative symptoms from Review of Systems.
- Added missing ADLs supported by medical records.
- Added Word comments explaining all changes made.
- [Note if limited records were received.]
- Found records to support the following internal medicine issues:
  - [Condition 1 – Primary diagnosis requested in cover letter]
  - [Condition 2]
  - [Condition 3]

Best regards,
[Diver Name]`,
  },
  {
    id: 'gmail-qme-followup-prelim',
    label: 'Follow-Up QME / AME Prelim Submission',
    platform: 'Client Gmail',
    whenToUse: 'Sending a follow-up (re-evaluation) preliminary report where prior supplemental opinions were carried forward.',
    subject: '[Applicant Name] – QME – Prelim (Follow-Up)',
    body: `Hi Dr. Sameer,

Please find attached the follow-up QME preliminary report.

Changes I made:
- Attached EAMS screenshot and current cover letter.
- Incorporated the following sections from the previous supplemental:
  - Current diagnoses, Causation, P&S, Impairment, Apportionment, Work restrictions, and Future medical care.
- Incorporated newly received medical records supporting:
  - [Existing condition 1]
  - [Existing condition 2]
  - [Relevant contributing factors]
- Additional internal medicine conditions identified in the records:
  - [Additional condition 1]
  - [Additional condition 2]
- Added Word comments explaining all changes made.

Best regards,
[Diver Name]`,
  },
  {
    id: 'gmail-qme-followup-final',
    label: 'Follow-Up QME / AME Finalization',
    platform: 'Client Gmail',
    whenToUse: 'Submitting a finalized post-evaluation follow-up QME/AME report — consolidate all updates (including supporting medical research) into a single email.',
    subject: '[Applicant Name] – QME – Follow-up',
    body: `Hi Dr. Sameer,

Please find attached the finalized follow-up QME report.

Changes I made:
- Updated Current Diagnosis.
  - Incorporated additional medical records and examination findings.
- Added supporting published medical research.
- Updated Causation.
- Updated P&S.
  - MMI established as of [date].
- Updated Impairment.
  - [Condition] – [Percentage]% WPI.
- Updated Apportionment.
  - Maintained previously expressed opinion (updated reasoning).
- Updated Work Restrictions.
- Updated Future Medical Care.

Best regards,
[Diver Name]`,
  },
  {
    id: 'gmail-report-submission',
    label: 'Supplemental Report Submission (Point-Wise)',
    platform: 'Client Gmail',
    whenToUse: 'Submitting a completed supplemental report to Dr. Gupta — concise section headings and clinical subpoints.',
    subject: '[Applicant Name] – Supplemental Report',
    body: `Hi Dr. Sameer,

Please find attached the updated supplemental report.

- Updated current diagnoses
  - Incorporated newly received cardiovascular and gastrointestinal records.
  - Updated treatment history and relevant diagnostic findings.

- Updated causation
  - Hypertensive cardiovascular disease – Partly industrial
    - Occupational stress and chronic musculoskeletal pain/medication exposure.
    - Aggravation of pre-existing hypertension.
  - Upper GI issues – 100% industrial
    - Prolonged NSAID use for industrial injuries and associated stress.

- Updated impairment & MMI
  - Finalized supported conditions; deferred remaining sections pending requested tests.

- Additional requests
  - Embedded diagnostic prescriptions for outstanding investigations.
  - Written request for historical medical records.

Best regards,
[Diver Name]`,
  },
  {
    id: 'gmail-depo-prelim',
    label: 'Deposition Prelim Submission',
    platform: 'Client Gmail',
    whenToUse: 'Submitting an internal Deposition Preparation Brief ahead of a scheduled deposition — quick clinical snapshot.',
    subject: '[Applicant Name] – Deposition Prelim',
    body: `Hi Dr. Sameer,

Please find attached the deposition prelim.

- Summarized all previous reports and prior deposition transcripts chronologically.
- Mapped medical opinion evolution across initial, supplemental, and amended reports.
- Highlighted key shifts in causation/apportionment and objective discrepancies.
- Flagged partially answered or outstanding prior attorney questions.
- Included a one-page quick-reference sheet for rapid retrieval during questioning.

Best regards,
[Diver Name]`,
  },
  {
    id: 'stakeholder-consolidated-missing',
    label: 'Missing Records for Upcoming Appointments',
    platform: 'Stakeholder Gmail',
    whenToUse: 'When multiple upcoming appointments with the same stakeholder are missing ROR or historian intake — consolidate cleanly into one email.',
    subject: 'Missing records for upcoming appointments',
    body: `Hi [Coordinator Name],

We have appointments scheduled for [Date], and we are still awaiting the following records:

- [Applicant A] – Pending ROR
- [Applicant B] – Pending History
- [Applicant C] – Pending Cover Letter & Records

Please let me know if these can be provided prior to the appointments so that we can prepare accordingly.

Best regards,
[Diver Name]`,
  },
  {
    id: 'stakeholder-missing-transcript',
    label: 'Missing Deposition Transcript Request',
    platform: 'Stakeholder Gmail',
    whenToUse: 'When a supplemental cover letter cites a prior deposition transcript that is missing from the supplied packet (mark tracker Yellow/Red as appropriate).',
    subject: '[Applicant Name] – Missing deposition transcript',
    body: `Dear [Coordinator Name],

I am writing regarding the supplemental request for applicant [Applicant Name].

I noticed that the cover letter mentions a previous deposition; however, the corresponding transcript cannot be found in our current records.

Could you please provide this transcript? I have attached a screenshot of the relevant portion of the cover letter for your reference.

Best regards,
[Diver Name]`,
  },
  {
    id: 'stakeholder-misaddressed',
    label: 'Misaddressed Supplemental / Critical Blocker',
    platform: 'Stakeholder Gmail',
    whenToUse: 'When a supplemental request is addressed to another evaluator or references an opinion Dr. Gupta never expressed (highlight tracker Red — ISSUES).',
    subject: 'Clarification Regarding Supplemental Request – [Applicant Name]',
    body: `Hi [Coordinator Name],

The attached supplemental request appears to be addressed to another physician [or references a prior opinion/record not present in Dr. Gupta's file].

Could you please confirm whether this request is intended for Dr. Gupta and provide the missing referenced documentation or clarification before we proceed?

Thank you,
[Diver Name]`,
  },
  {
    id: 'leave-request',
    label: 'Leave Approval Request (Step 1)',
    platform: 'Client Gmail',
    whenToUse: 'Step 1 of leave protocol — obtain Dr. Gupta approval first, screenshot his reply, send to Pod Leader Rilwan, then submit in MIHCM.',
    subject: 'Leave Request – [Start Date] to [End Date]',
    body: `Hi Dr. Sameer,

I would like to request leave from [Start Date] to [End Date]. Please let me know if these dates would be convenient for you.

I will ensure that upcoming assignments are addressed accordingly before my leave.

Thank you,
[Diver Name]`,
  },
];

export interface HighlightSegment {
  text: string;
  highlight?: boolean;
}

export interface HighlightExample {
  id: string;
  specialty: string;
  title: string;
  context: string;
  segments: HighlightSegment[];
  teachingPoints: string[];
  commonMistake: string;
}

export const HIGHLIGHT_EXAMPLES: HighlightExample[] = [
  {
    id: 'htn-full',
    specialty: 'Hypertension / Cardiology',
    title: 'Primary Care & Cardiology Follow-Up — Uncontrolled HTN & Medication Escalation',
    context: 'Full clinic progress note for evaluating industrial hypertensive cardiovascular disease.',
    segments: [
      { text: '05/12/2023 – Primary Care Follow-Up Note: ' },
      { text: 'Applicant presented for routine 3-month medication check. ' },
      { text: 'Vitals: Wt 198 lbs, HR 74 bpm, Temp 98.2°F, ' },
      { text: 'Blood pressure was 164/96 mmHg (repeat 162/94 mmHg).', highlight: true },
      { text: ' He denied chest pain, orthopnea, and lower extremity edema. ' },
      { text: 'Lungs clear to auscultation bilaterally; regular rate and rhythm without murmurs. ' },
      { text: 'ECG demonstrated ' },
      { text: 'left ventricular hypertrophy by voltage criteria.', highlight: true },
      { text: ' Assessment & Plan: Uncontrolled hypertension despite monotherapy. Advised to ' },
      { text: 'continue losartan 100 mg daily and initiate amlodipine 5 mg daily.', highlight: true },
      { text: ' Routine lipid panel and annual flu vaccine discussed. Follow up in 4 weeks.' },
    ],
    teachingPoints: [
      'Bold and underline only clinically relevant objective readings (164/96 mmHg, repeat 162/94 mmHg), target-organ findings (LVH on ECG), and medication escalations.',
      'Leave the entry date (05/12/2023), unrelated vitals (weight, HR, temp), pertinent negatives, and routine preventive care unhighlighted.',
      'Preserve the exact original wording of the medical record verbatim.',
      'Apply the exact same bold + underline formatting in BOTH Medical Records to Support and the Review of Records.',
    ],
    commonMistake: 'Highlighting the entire paragraph including the date, routine vitals, and pertinent negatives ("denied chest pain"), which buries the actionable BP, LVH, and medication data.',
  },
  {
    id: 'dm-neuropathy',
    specialty: 'Diabetes / Endocrinology',
    title: 'Endocrinology Progress Note — Glycemic Control & Peripheral Neuropathy',
    context: 'Full specialty note showing how to isolate subtle neuropathy findings buried in a routine visit.',
    segments: [
      { text: '11/04/2024 – Endocrinology Follow-Up: ' },
      { text: 'Applicant returns for Type 2 diabetes management. ' },
      { text: 'Labs reviewed: ' },
      { text: 'HbA1c 8.4% (up from 7.6% six months prior)', highlight: true },
      { text: '; fasting glucose 186 mg/dL; normal TSH and CBC. ' },
      { text: 'He denied polyuria, polydipsia, or hypoglycemic episodes, but reported ' },
      { text: 'intermittent numbness and tingling in bilateral feet', highlight: true },
      { text: ' worsening at night over the past six months. ' },
      { text: 'Physical exam: Alert, oriented x3; cranial nerves II–XII intact; ' },
      { text: 'decreased monofilament sensation distally in both feet.', highlight: true },
      { text: ' Plan: ' },
      { text: 'Continue metformin 1000 mg BID and initiate gabapentin 300 mg nightly.', highlight: true },
      { text: ' Referred to podiatry for diabetic foot care. Influenza vaccine administered today.' },
    ],
    teachingPoints: [
      'Capture glycemic trend (HbA1c 8.4%), subjective neuropathic symptoms, objective monofilament exam deficits, and targeted pharmacotherapy.',
      'Leave normal unrelated labs (TSH, CBC), pertinent negatives, and routine vaccinations unhighlighted.',
      'Flag subtle foot numbness and monofilament deficits so Dr. Gupta can evaluate diabetic peripheral neuropathy impairment.',
    ],
    commonMistake: 'Overlooking brief mentions of distal numbness or monofilament deficits buried inside a long endocrinology note.',
  },
  {
    id: 'gi-nsaid',
    specialty: 'Upper & Lower GI',
    title: 'Gastroenterology Consultation — NSAID Gastritis, EGD & Colonoscopy',
    context: 'Full GI consult linking orthopedic pain medication exposure to compensable consequence pathology.',
    segments: [
      { text: '03/17/2025 – Gastroenterology Consultation: ' },
      { text: 'Referred for persistent abdominal discomfort. History notable for ' },
      { text: 'daily meloxicam and ibuprofen use for chronic industrial low back pain', highlight: true },
      { text: ' since 2022. Applicant reports ' },
      { text: 'postprandial epigastric burning, acid reflux, and intermittent diarrhea.', highlight: true },
      { text: ' Denies dysphagia, melena, or unintentional weight loss. ' },
      { text: 'Abdomen soft, non-distended, mild epigastric tenderness without guarding. ' },
      { text: 'Diagnostic review: EGD demonstrated ' },
      { text: 'moderate antral erythema and erosive gastritis; gastric biopsy H. pylori negative.', highlight: true },
      { text: ' Colonoscopy was normal to the cecum without colitis or polyps. ' },
      { text: 'Plan: Discontinue OTC NSAIDs and ' },
      { text: 'initiate omeprazole 40 mg daily.', highlight: true },
      { text: ' Dietary handout provided.' },
    ],
    teachingPoints: [
      'Highlight the causal link (prolonged NSAID exposure for industrial musculoskeletal pain) alongside objective EGD/biopsy confirmation and H. pylori status.',
      'Distinguish clearly between abnormal EGD/biopsy findings and a normal colonoscopy.',
      'Include acid-suppression therapy (PPI dose) as ongoing treatment evidence.',
    ],
    commonMistake: 'Conflating visual endoscopy results with biopsy pathology, or omitting H. pylori negative status.',
  },
  {
    id: 'pulm-cardio',
    specialty: 'Cardiopulmonary / Valvular',
    title: 'Cardiology Exercise Stress & Pulmonary Evaluation',
    context: 'Full specialist note demonstrating functional capacity (METs), valvular findings, and pending CPET.',
    segments: [
      { text: '09/22/2025 – Cardiology Follow-Up: ' },
      { text: 'Applicant evaluated for exertional fatigue and palpitations. ' },
      { text: 'Current medications include ' },
      { text: 'continued warfarin anticoagulation', highlight: true },
      { text: ' with therapeutic INR 2.4. ' },
      { text: 'Reports ' },
      { text: 'exertional dyspnea with climbing one flight of stairs and intermittent palpitations.', highlight: true },
      { text: ' Denies syncope or orthopnea. ' },
      { text: 'Echocardiogram confirms ' },
      { text: 'moderate aortic regurgitation with preserved LVEF 60%.', highlight: true },
      { text: ' Bruce protocol treadmill exercise duration improved from 5:24 to 6:02, ' },
      { text: 'reaching 7.1 METs.', highlight: true },
      { text: ' Plan: Maintain anticoagulation; ' },
      { text: 'order cardiopulmonary exercise testing (CPET) with measured peak oxygen uptake', highlight: true },
      { text: ' to evaluate persistent deconditioning. Routine return visit in 6 months.' },
    ],
    teachingPoints: [
      'Highlight objective functional capacity (7.1 METs), echocardiogram pathology (aortic regurgitation), ongoing anticoagulation, and specific diagnostic test orders (CPET).',
      'Leave routine visit scheduling and pertinent negatives unhighlighted.',
      'Exact METs and echocardiogram metrics directly anchor AMA Guides cardiovascular impairment class.',
    ],
    commonMistake: 'Highlighting general narrative filler instead of the exact objective metrics (METs, LVEF, valve severity, and CPET order) that determine AMA impairment class.',
  },
];

export const SHIFT_SCHEDULE = [
  { day: 'Monday', standard: '10:30 PM – 6:30 AM', dst: '9:30 PM – 5:30 AM', status: 'Working (Sync)' },
  { day: 'Tuesday', standard: 'Off', dst: 'Off', status: 'Day Off' },
  { day: 'Wednesday', standard: 'Off', dst: 'Off', status: 'Day Off' },
  { day: 'Thursday', standard: '8:30 PM – 4:30 AM', dst: '7:30 PM – 3:30 AM', status: 'Working (Sync)' },
  { day: 'Friday', standard: '10:30 PM – 6:30 AM', dst: '9:30 PM – 5:30 AM', status: 'Working (Sync)' },
  { day: 'Saturday', standard: '8:30 PM – 4:30 AM', dst: '7:30 PM – 3:30 AM', status: 'Working (Sync)' },
  { day: 'Sunday', standard: '8:30 PM – 4:30 AM', dst: '7:30 PM – 3:30 AM', status: 'Working (Sync)' },
];

export const SYSTEMS_MATRIX = [
  { platform: 'Quo (Calls, SMS, Clock-In/Out)', purpose: 'Shift clock-in/clock-out, quick texts, urgent physician or stakeholder calls', provider: 'Oceans', category: 'Oceans' },
  { platform: 'Check Point SASE (VPN)', purpose: 'Required VPN for secure access to external stakeholder record portals', provider: 'Oceans', category: 'Oceans' },
  { platform: 'Oceans Gmail', purpose: 'Internal Oceans HR communications, Pod Leader Rilwan, leave confirmation', provider: 'Oceans', category: 'Oceans' },
  { platform: 'MIHCM Platform', purpose: 'Formal HR leave application submission and tracking', provider: 'Oceans', category: 'Oceans' },
  { platform: 'Oceans-Provided Laptop', purpose: 'Exclusive local storage for sequential applicant folders, records & reports', provider: 'Oceans', category: 'Oceans' },
  { platform: 'Medical-Legal Case Tracker', purpose: 'Primary visual web tracker for deadlines, statuses, history & analytics', provider: 'Diver-Built', category: 'Client' },
  { platform: 'Google Sheets (Evaluation DB)', purpose: 'Backup assignment database shared with Dr. Gupta (legacy Apps Script Event ID/Folder Link)', provider: 'Diver / Dr. Gupta', category: 'Client' },
  { platform: 'Client Gmail', purpose: 'Primary communication with Dr. Gupta, report submissions & stakeholder correspondence', provider: 'Dr. Gupta', category: 'Client' },
  { platform: 'Google Calendar', purpose: 'Applicant evaluation schedule visibility, cancellations & cross-checking', provider: 'Dr. Gupta', category: 'Client' },
  { platform: 'Google Meet', purpose: 'Live screen-sharing sessions for collaborative report edits with Dr. Gupta', provider: 'Google Account', category: 'Client' },
  { platform: 'Arrowhead ShareFile', purpose: 'QME, Supplemental, SIBTF records, prepared templates, schedules & archives', provider: 'Arrowhead', category: 'Stakeholder' },
  { platform: 'PPMC Files Portal', purpose: 'QME, Supplemental, archived reports & occasional SIBTF documentation', provider: 'PPMC', category: 'Stakeholder' },
  { platform: 'OrganizeMed Dashboard', purpose: 'SIBTF case dashboard and records (currently paused pending July 2026 rules)', provider: 'OrganizeMed', category: 'Stakeholder' },
  { platform: 'Microsoft Word', purpose: 'Drafting, Word comments on prelims, bold/underline highlighting, finalization', provider: 'Local Install', category: 'Local & Reference' },
  { platform: 'Apple Preview', purpose: 'Routine local PDF viewing and raw medical record inspection (Adobe optional)', provider: 'Local macOS App', category: 'Local & Reference' },
  { platform: 'AMA Guides (Local PDF)', purpose: 'Standardized impairment rating chapters, tables, and classifications', provider: 'Local PDF', category: 'Local & Reference' },
  { platform: 'CA EAMS Public Portal', purpose: 'WCAB/ADJ number verification and industrial DOI / CT confirmation', provider: 'Public (CA DWC)', category: 'Local & Reference' },
  { platform: 'PubMed', purpose: 'Peer-reviewed clinical literature supporting causation and medical opinions', provider: 'Public (NIH)', category: 'Local & Reference' },
];

export const MOCK_SUPPLEMENTAL_TRACKER = [
  { serial: 'TRK-201', applicant: 'Applicant A', dueDate: '2027-02-18', completedDate: '2026-12-12', status: 'Completed', color: 'green' as const, source: 'Arrowhead', notes: 'Supplemental emailed to Dr. Gupta' },
  { serial: 'TRK-202', applicant: 'Applicant B', dueDate: '2027-01-25', completedDate: '2026-12-14', status: 'Completed – Initial Evaluation', color: 'green' as const, source: 'PPMC', notes: 'Post-exam initial QME finalized' },
  { serial: 'TRK-203', applicant: 'Applicant C', dueDate: '2027-01-08', completedDate: '2026-12-15', status: 'Completed – Prelim', color: 'yellow' as const, source: 'Arrowhead', notes: 'Prelim sent; awaiting scheduled exam date' },
  { serial: 'TRK-204', applicant: 'Applicant D', dueDate: '2027-01-14', completedDate: '2026-12-13', status: 'Completed – F/U', color: 'green' as const, source: 'PPMC', notes: 'Follow-up re-evaluation finalized' },
  { serial: 'TRK-205', applicant: 'Applicant E', dueDate: '2027-01-11', completedDate: '2026-12-15', status: 'Completed – Deposition Prelim', color: 'green' as const, source: 'Arrowhead', notes: '9-section deposition brief emailed' },
  { serial: 'TRK-206', applicant: 'Applicant F', dueDate: '2026-12-29', completedDate: '—', status: 'Pending', color: 'yellow' as const, source: 'PPMC', notes: 'Awaiting missing deposition transcript' },
  { serial: 'TRK-207', applicant: 'Applicant G', dueDate: '2027-01-05', completedDate: '—', status: 'ISSUES', color: 'red' as const, source: 'Arrowhead', notes: 'Cover letter cites unprovided records; stakeholder emailed with screenshot' },
];

export const MOCK_SIBTF_TRACKER = [
  { serial: 'SIB-041', stakeholder: 'OrganizeMed', applicant: 'Applicant O-1', completedDate: '2026-06-18', status: 'Completed', color: 'green' as const, notes: 'Fully finalized pre-July 2026; EAMS & CL attached.' },
  { serial: 'SIB-042', stakeholder: 'Arrowhead', applicant: 'Applicant A-8', completedDate: '2026-06-24', status: 'Prelim', color: 'yellow' as const, notes: 'Preliminary report sent; awaiting evaluation.' },
  { serial: 'SIB-043', stakeholder: 'PPMC', applicant: 'Applicant P-4', completedDate: '2026-06-29', status: 'Completed with request for records', color: 'yellow' as const, notes: 'Evaluated & sent; awaiting requested cardiology records.' },
  { serial: 'SIB-044', stakeholder: 'OrganizeMed', applicant: 'New Assignments', completedDate: '—', status: 'Paused (July 2026 Law)', color: 'yellow' as const, notes: 'Resume once revised 2027 qualification guidelines are issued.' },
];

export const SIBTF_CHECKLIST_ITEMS = [
  'Checked July 2026 legislative update status before completing Initial SIBTF Summary',
  'Verified WCAB/ADJ number and exact Date of Injury / CT period on CA EAMS portal',
  'Captured and inserted clean EAMS screenshot and verified discrepancies against history',
  'Reviewed Cover Letter and inserted screenshot under Question 2 if 35% threshold is confirmed',
  'Copied Complaints Secondary to Subsequent Industrial Injury cleanly into Diagnosis section',
  'Copied every Pre-Existing Condition complaint and matched chronological supporting records',
  'Applied identical bold + underline formatting in both Medical Records to Support and Review of Records',
  'Left all record dates unhighlighted and preserved verbatim original record wording',
  'Deferred out-of-specialty conditions (e.g., ophthalmology, psychiatry) to appropriate specialists',
  'Prelim ONLY: Confirmed no Work Restrictions or post-exam opinions were prematurely added',
  'Finalization ONLY: Completed Discussion, Causation, P&S, AMA Impairment, Apportionment, Specialty Referral & definitive condition-specific Work Restrictions',
  'Excluded unnecessary sections (Conclusions, Summary of Work Restrictions, Overlap vs. CVC, Modern/Traditional Approach, Specific Cover Letter Answers) while preserving Reasons for Opinion',
];

export const QME_CHECKLIST_ITEMS = [
  'Reviewed all stakeholder documents (raw records, hyperlinked PDF, editable ROR, AA & DA cover letters, panel letter)',
  'Verified demographic details, WCAB/ADJ number, and injury dates via CA EAMS portal and attached EAMS screenshot',
  'Attached relevant Applicant Attorney and Defense/Insurance cover letter screenshots in introductory section',
  'Follow-Up ONLY: Reviewed all prior reports & depositions chronologically and carried forward latest confirmed opinion sections',
  'Audited carried-forward sections for internal contradictions (e.g., conflicting P&S/MMI header vs. narrative) and resolved at finalization',
  'Independently inspected raw medical records (not just ROR) to spot additional internal medicine conditions and omissions',
  'Updated historian-provided ADLs where supported by medical records and added Word comments explaining rationale',
  'Removed negative Review of Systems (ROS) findings and empty system headings so Dr. Gupta scans cleanly',
  'Drafted Current Diagnosis paragraphs (keeping provisional wording in prelims) + bold/underlined excerpts & raw record screenshots',
  'Where appropriate, incorporated accurately cited published medical literature directly supporting clinical reasoning',
  'Incorporated and highlighted the complete ROR (or full combined AA + DA ROR) preserving original cell-text verbatim',
  'Post-Appointment Finalization: Updated exam findings, AMA Guides impairment, apportionment (checking prior % first), work restrictions (deferring unrelated specialties), FMC, and embedded diagnostic Prescriptions',
  'Post-Appointment Finalization: Removed all preliminary Word comments & unused options; consolidated all changes into one submission email; marked Completed – Initial Evaluation or Completed – F/U (Green)',
];

export const DEPO_CHECKLIST_ITEMS = [
  'Collected and arranged chronologically: initial QME/AME, re-evaluations, all supplementals, amended supplementals, and prior deposition transcripts',
  'Completed Section 1 (Case & Deposition Overview table) and Section 2 (Point-Wise Case Summary explaining why opinions evolved)',
  'Audited prior attorney questions in Section 3 (Fully answered / Partially answered / Unanswered / Deferred)',
  'Differentiated original vs. amended supplementals separately in Section 4 (Report & Deposition Chronology)',
  'Included an “Important Development” conclusion under every report/transcript entry in Section 5',
  'Built Section 6 (Current Confirmed Opinion Matrix) with exact report + page citations, tracing unchanged issues back to the report that last explicitly addressed them',
  'Compiled Section 7 (Key Objective Medical Chronology tailored to disputed parameters) and Section 8 (TD & Work Status separating Dr. Gupta from other specialists)',
  'Completed Section 9 (One-Page Quick-Reference Sheet) plus optional Anticipated Questions for notable discrepancies',
  'Emailed Dr. Gupta a concise point-wise summary before the deposition date and marked tracker/folder Completed – Deposition Prelim (Green)',
];

export const WEEK1_CHECKLIST = [
  'Confirm Oceans laptop setup, Check Point SASE VPN connectivity, and Quo login via Oceans',
  'Confirm Client Gmail, Google Calendar access, Case Tracker access, and Arrowhead / PPMC / OrganizeMed portal logins',
  'Review Sniffles & Itch practice profile and Dr. Gupta’s Internal Medicine medical-legal scope',
  'Observe outgoing/training Diver preparing QME, AME, SIBTF, Deposition, and Supplemental reports',
  'Learn incoming template anatomy (historian intake vs. Diver sections vs. Review of Records)',
  'Master the bold + underline highlighting rules in both supporting excerpts and ROR',
  'Learn the 3-color tracking system (Green / Yellow / Red ISSUES) and sequential local folder naming (1, 2, 3)',
  'Observe Quo clock-in/clock-out rhythm and point-wise Gmail report submission formatting',
];

export const WEEK2_CHECKLIST = [
  'Draft first independent preliminary and supplemental sample reports for calibration',
  'Practice independent raw-record inspection (catching findings omitted from ROR) and subtle findings (e.g., neuropathy)',
  'Compare self-drafted reports against previously finalized Dr. Gupta examples and personally execute any requested revisions',
  'Document Dr. Gupta’s recurring amendments and stylistic preferences in your local reference archive',
  'Set up local Reference Library folders covering all 8 report categories & 8 clinical specialties',
  'Practice independent stakeholder follow-ups (consolidated missing records, missing transcripts, misaddressed requests)',
  'Verify zero-PHI discipline across local folders, Apple Preview, and strict local-only document handling',
  'Transition to independent case ownership with proactive 1–2 month deadline buffering',
];
