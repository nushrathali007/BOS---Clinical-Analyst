export type ChapterId =
  | 'overview'
  | 'client-practice'
  | 'management-escalation'
  | 'communication-templates'
  | 'logistics-schedule'
  | 'systems-security'
  | 'onboarding-first-two-weeks'
  | 'sibtf-sop'
  | 'highlighting-lab'
  | 'execution-database';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  group: 'Foundation' | 'Operations & Logistics' | 'Clinical SOPs & Labs';
  summary: string;
  status: 'Verified' | 'Updated July 2026' | 'Includes Drafts';
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'overview',
    number: '01',
    title: 'Introduction & Role Scope',
    shortTitle: 'Intro & Role Scope',
    group: 'Foundation',
    summary: 'Oceans Dive Manual v5 (BOS track), role profile, core responsibilities, and manual governance.',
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
    title: 'Management Style, Autonomy & Escalation',
    shortTitle: 'Management & Escalation',
    group: 'Foundation',
    summary: 'Clinical autonomy, decision rights, deadline buffers, escalation routing, and task prioritization.',
    status: 'Verified',
  },
  {
    id: 'communication-templates',
    number: '04',
    title: 'Communication & Copyable Templates',
    shortTitle: 'Communication & Templates',
    group: 'Operations & Logistics',
    summary: 'Channel routing, Quo clock-in/clock-out rules, point-wise submission emails, and stakeholder follow-ups.',
    status: 'Verified',
  },
  {
    id: 'logistics-schedule',
    number: '05',
    title: 'Schedule, Leave & Working Hours',
    shortTitle: 'Schedule & Leave',
    group: 'Operations & Logistics',
    summary: 'Year-round Sri Lankan Time synchronous schedule (US Standard vs. DST), 5-step MIHCM leave flow, and downtime.',
    status: 'Verified',
  },
  {
    id: 'systems-security',
    number: '06',
    title: 'Systems, Portals & Data Confidentiality',
    shortTitle: 'Systems & Security',
    group: 'Operations & Logistics',
    summary: 'External stakeholder portals, Oceans-provisioned Quo & Check Point SASE VPN, local storage rules, and AI guardrails.',
    status: 'Verified',
  },
  {
    id: 'onboarding-first-two-weeks',
    number: '07',
    title: 'First Two Weeks & Onboarding Plan',
    shortTitle: 'First Two Weeks',
    group: 'Operations & Logistics',
    summary: 'Learning timeline, interactive Week 1 & Week 2 onboarding checklists, and de-identified reference library.',
    status: 'Verified',
  },
  {
    id: 'sibtf-sop',
    number: '08',
    title: 'SOP 01 — Preparing SIBTF Reports',
    shortTitle: 'SIBTF Report SOP',
    group: 'Clinical SOPs & Labs',
    summary: 'July 2026 legislative update, 3-stage template-to-final workflow, EAMS & cover letter verification, and QA checklist.',
    status: 'Updated July 2026',
  },
  {
    id: 'highlighting-lab',
    number: '09',
    title: 'Medical Record Highlighting Lab',
    shortTitle: 'Highlighting Lab',
    group: 'Clinical SOPs & Labs',
    summary: 'Interactive before-and-after bold & underline clinical training across hypertension, diabetes, GI, and cardiac records.',
    status: 'Verified',
  },
  {
    id: 'execution-database',
    number: '10',
    title: 'Calendar SOP, Evaluation Database & Roadmap',
    shortTitle: 'Database & Roadmap',
    group: 'Clinical SOPs & Labs',
    summary: '10-step appointment management SOP, de-identified Evaluation Database tracker, in-report prescriptions, and pending SOPs.',
    status: 'Includes Drafts',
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
    excerpt: 'Functional role: Medical Writer / Clinical Analyst reporting directly to Dr. Sameer Gupta, MD. Oceans Pod Leader: Rilwan. AOS SOPs excluded.',
    keywords: 'oceans diver bos aos rilwan lead specialist medical writer clinical analyst responsibilities',
  },
  {
    id: 's-practice',
    chapterId: 'client-practice',
    category: 'Foundation',
    title: 'Sniffles & Itch & Dr. Sameer Gupta, MD Profile',
    excerpt: 'Temecula, CA practice (41715 Winchester Rd, Ste 206). Allergy & Immunology clinical practice; Internal Medicine QME, IME, SIBTF, and Supplemental evaluations.',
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
    title: 'Clinical Autonomy & Decision-Making Authority Matrix',
    excerpt: 'Diver independently drafts diagnoses, causation, P&S, AMA impairment, apportionment, and work restrictions. Dr. Gupta holds sole external submission authority.',
    keywords: 'autonomy decision rights causation impairment apportionment final audit submission escalation',
  },
  {
    id: 's-triage',
    chapterId: 'management-escalation',
    category: 'SOPs',
    title: '5-Level Task Prioritization & Subtle Clinical Detail',
    excerpt: 'Critical to Development triage framework, 1–2 month early completion practice, same-day exam finalization, and diabetic neuropathy foot numbness example.',
    keywords: 'priority triage deadline neuropathy foot numbness diabetes kpi quality quantity',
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
    id: 's-submission-email',
    chapterId: 'communication-templates',
    category: 'Templates',
    title: 'Point-Wise Report Submission Email Template',
    excerpt: 'Structured bullet points for Dr. Gupta: Updated Diagnoses, Causation subpoints (hypertensive CVD, Upper GI NSAID/stress), Impairment, Additional Requests.',
    keywords: 'gmail email submission bullet points causation industrial nsaid stress hypertensive',
  },
  {
    id: 's-stakeholder-emails',
    chapterId: 'communication-templates',
    category: 'Templates',
    title: 'Stakeholder Follow-Up Emails (Misaddressed Request & Pending Records)',
    excerpt: 'Ready-to-copy templates for clarifying misaddressed supplemental requests and chasing missing history/ROR ahead of evaluations.',
    keywords: 'stakeholder email misaddressed supplemental missing records history appointment reminder',
  },
  {
    id: 's-schedule',
    chapterId: 'logistics-schedule',
    category: 'Foundation',
    title: 'Working Schedule — Sri Lankan Time (US Standard vs. DST)',
    excerpt: 'Thursday–Monday, 40 synchronous hours/week (0 async), Tuesday & Wednesday off. Standard: Mon/Fri 10:30 PM–6:30 AM, Thu/Sat/Sun 8:30 PM–4:30 AM.',
    keywords: 'schedule hours sri lanka dst daylight saving pacific time synchronous off days',
  },
  {
    id: 's-leave',
    chapterId: 'logistics-schedule',
    category: 'SOPs',
    title: '5-Step Leave Application Protocol (Dr. Gupta → Rilwan → MIHCM)',
    excerpt: 'Request client approval, screenshot approval, forward to Pod Leader Rilwan, submit on MIHCM HR portal, and verify formal confirmation.',
    keywords: 'leave vacation pto mihcm rilwan approval screenshot hr',
  },
  {
    id: 's-portals',
    chapterId: 'systems-security',
    category: 'Systems',
    title: 'External Portals — Arrowhead, PPMC, OrganizeMed, EAMS & PubMed',
    excerpt: 'Direct quick-access links to Arrowhead ShareFile, PPMC Files, OrganizeMed Dashboard, California DWC EAMS Case Search, and PubMed.',
    keywords: 'portal url link sharefile ppmcltd organizemed eams dwc pubmed',
  },
  {
    id: 's-vpn-quo',
    chapterId: 'systems-security',
    category: 'Systems',
    title: 'Systems & Access Matrix (Quo & Check Point SASE VPN by Oceans)',
    excerpt: 'Both Quo and Check Point SASE VPN are provisioned directly by Oceans. Client Gmail & Calendar by Dr. Gupta. Apple Preview & local AMA Guides PDF.',
    keywords: 'vpn check point sase quo gmail oceans laptop apple preview word ama guides',
  },
  {
    id: 's-security-ai',
    chapterId: 'systems-security',
    category: 'Systems',
    title: 'Confidentiality, Local Storage & AI Guardrails',
    excerpt: 'Work exclusively on Oceans laptop; no USB drives or online PDF converters; never enter PHI, names, DOB, WCAB numbers, or records into ChatGPT or Gemini.',
    keywords: 'confidentiality hipaa phi security local storage usb cloud chatgpt gemini ai policy',
  },
  {
    id: 's-onboarding',
    chapterId: 'onboarding-first-two-weeks',
    category: 'Foundation',
    title: 'First Two Weeks Onboarding Checklist & Reference Library',
    excerpt: '10-day structured handoff, 2–3 month physician feedback curve, interactive Week 1 & Week 2 checklists, and 8×8 clinical reference library matrix.',
    keywords: 'onboarding first two weeks checklist training reference library learning curve',
  },
  {
    id: 's-sibtf-alert',
    chapterId: 'sibtf-sop',
    category: 'SOPs',
    title: 'SIBTF July 2026 Legislative Changes Warning Notice',
    excerpt: 'New SIBTF cases paused as of Dec 2026; qualification criteria, 35% threshold, and Initial SIBTF Summary require review before 2027 resumption.',
    keywords: 'sibtf july 2026 legislative change pause warning 35% threshold eligibility qualification',
  },
  {
    id: 's-sibtf-workflow',
    chapterId: 'sibtf-sop',
    category: 'SOPs',
    title: 'SOP 01 — SIBTF Preliminary vs. Finalized Workflow',
    excerpt: 'Stage 1 Historian Template → Stage 2 Prelim (Subsequent & Pre-Existing diagnoses + records only) → Stage 3 Post-Exam Finalization (Discussion through Specialty Referral + work restrictions).',
    keywords: 'sibtf prelim preliminary finalized work restrictions exclusions overlap cvc modern approach reasons for opinion',
  },
  {
    id: 's-eams',
    chapterId: 'sibtf-sop',
    category: 'SOPs',
    title: 'EAMS Case Search & Cover Letter Screenshot Verification',
    excerpt: 'Verify WCAB/ADJ number, specific vs. CT date of injury via CA DWC EAMS portal; attach EAMS screenshot and place Cover Letter screenshot under Question 2.',
    keywords: 'eams wcab adj cumulative trauma screenshot cover letter question 2',
  },
  {
    id: 's-highlighting',
    chapterId: 'highlighting-lab',
    category: 'SOPs',
    title: 'Medical Record Highlighting Lab (Bold + Underline Rules)',
    excerpt: 'Apply identical bold+underline formatting in Medical Records to Support and Review of Records. Leave dates unhighlighted; preserve original wording.',
    keywords: 'bold underline highlight hypertension blood pressure diabetes neuropathy gastritis nsaid records',
  },
  {
    id: 's-calendar',
    chapterId: 'execution-database',
    category: 'SOPs',
    title: '10-Step Applicant Appointment & Google Calendar SOP',
    excerpt: 'Cross-reference Arrowhead, PPMC, OrganizeMed schedules against Dr. Gupta Google Calendar; prevent duplicates; chase missing history & ROR before exam.',
    keywords: 'calendar appointment google schedule duplicates history ror follow up',
  },
  {
    id: 's-database',
    chapterId: 'execution-database',
    category: 'Systems',
    title: 'BOS Task Tracker — Evaluation Database & In-Report Prescriptions',
    excerpt: 'Google Sheets tracker maintained by Diver and shared only with Dr. Gupta. Separate Supplemental and SIBTF tabs, plus in-report prescription layout and pending SOP roadmap.',
    keywords: 'evaluation database google sheets tracker supplemental sibtf prescription signature qme draft roadmap',
  },
];

export const EXTERNAL_PORTALS = [
  {
    name: 'Arrowhead ShareFile',
    stakeholder: 'Arrowhead Evaluation Services',
    url: 'https://arrowheadeval.sharefile.com/',
    website: 'https://arrowheadeval.com/',
    scope: 'QME, Supplemental & SIBTF records, templates, schedules',
    status: 'Active' as const,
    vpnNote: 'Check Point SASE VPN may be required',
  },
  {
    name: 'PPMC Files Portal',
    stakeholder: 'Premier Physicians Management Company',
    url: 'https://files.ppmcltd.com/HTCOMNET/Default.aspx?action=download&file=Dr.%20S%20Gupta%2FBilled%20Reports/Flores%2C%20Fernando%20QME%2010.17.26%20SG.pdf',
    website: 'https://ppmcltd.com/',
    scope: 'QME, Supplemental & occasional SIBTF documentation',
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
    vpnNote: 'Capture clean screenshot for SIBTF reports',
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
  {
    name: 'Sniffles & Itch Practice Site',
    stakeholder: 'Dr. Sameer Gupta, MD',
    url: 'https://snifflesanditch.com/',
    website: 'https://snifflesanditch.com/',
    scope: 'Temecula practice credentials, hours & clinical background',
    status: 'Client Site' as const,
    vpnNote: 'Mon–Fri 8 AM–5 PM PT (Admin days: Mon & Fri)',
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
    whenToUse: 'End of every shift — list every applicant worked on and specify the report type and completion status.',
    body: `Hi Dr. Sameer,

Logging out.

Worked on the following today:
- [Applicant A] – Supplemental report (completed & emailed).
- [Applicant B] – QME preliminary report (completed & emailed).
- [Applicant C] – Supplemental report (in progress — reviewing ROR).
- [Applicant D] – AME preliminary report (completed & emailed).`,
  },
  {
    id: 'gmail-report-submission',
    label: 'Report Submission Email (Point-Wise)',
    platform: 'Client Gmail',
    whenToUse: 'Submitting a completed report to Dr. Gupta — use crisp section headings and concise subpoints so he can audit rapidly.',
    subject: '[Applicant Name] – Supplemental Report',
    body: `Hi Dr. Sameer,

Please find attached the updated supplemental report.

- Updated current diagnoses
  - Incorporated additional cardiovascular and gastrointestinal records.
  - Updated treatment history and relevant diagnostic findings.

- Updated causation
  - Hypertensive cardiovascular disease – Partly industrial
    - Occupational stress associated with correctional duties.
    - Chronic musculoskeletal pain and associated medication use.
    - Aggravation of pre-existing hypertension.
  - Upper GI issues – 100% industrial
    - Prolonged NSAID use for industrial injuries.
    - Associated occupational stress.

- Updated impairment
  - Incorporated additional diagnostic findings.
  - Deferred final impairment pending outstanding investigations.

- Additional requests
  - Updated cardiology records.
  - Outstanding diagnostic studies.

Regards,
[Diver Name]`,
  },
  {
    id: 'stakeholder-misaddressed',
    label: 'Misaddressed Supplemental Request',
    platform: 'Stakeholder Gmail',
    whenToUse: 'When a supplemental request arrives addressed to another evaluator — confirm directly with Arrowhead, PPMC, or OrganizeMed without escalating to Dr. Gupta.',
    subject: 'Clarification Regarding Supplemental Request – [Applicant Name]',
    body: `Hi [Coordinator Name],

The attached supplemental request appears to be addressed to another physician.

Could you please confirm whether this request is intended for Dr. Gupta or if it was forwarded to us in error?

Thank you,
[Diver Name]
On behalf of Dr. Sameer Gupta, MD`,
  },
  {
    id: 'stakeholder-missing-records',
    label: 'Pending History & Medical Records Reminder',
    platform: 'Stakeholder Gmail',
    whenToUse: 'Before an upcoming evaluation when the historian intake or Review of Records (ROR) has not yet been uploaded to the portal.',
    subject: 'Pending History and Medical Records – [Applicant Name]',
    body: `Hi [Coordinator Name],

The applicant is scheduled for an evaluation with Dr. Gupta on [Appointment Date].

We have yet to receive the following:
- Completed applicant history.
- Review of medical records (ROR).

Could you please forward these at your earliest convenience to allow sufficient time for preliminary report preparation?

Thank you,
[Diver Name]
On behalf of Dr. Sameer Gupta, MD`,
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
    specialty: 'Hypertension',
    title: 'Follow-Up Visit — Blood Pressure & Antihypertensive Escalation',
    context: 'Supporting record for pre-existing or industrial hypertensive cardiovascular disease.',
    segments: [
      { text: '05/12/2023 – The applicant presented for routine follow-up. ' },
      { text: 'Blood pressure was 164/96 mmHg.', highlight: true },
      { text: ' He denied chest pain and shortness of breath. He was advised to ' },
      { text: 'continue losartan 100 mg daily and initiate amlodipine 5 mg daily.', highlight: true },
    ],
    teachingPoints: [
      'Bold and underline only clinically relevant objective readings (164/96 mmHg) and medication changes.',
      'Leave the entry date (05/12/2023) unhighlighted for clean chronological scanning.',
      'Preserve the exact original wording of the medical record verbatim.',
      'Apply the exact same bold + underline formatting in BOTH Medical Records to Support and the Review of Records.',
    ],
    commonMistake: 'Highlighting the entire sentence including the date and unrelated pertinent negatives ("denied chest pain"), which buries the actionable BP and medication data.',
  },
  {
    id: 'htn-vitals',
    specialty: 'Hypertension',
    title: 'Compact Vital Signs Excerpt',
    context: 'Short clinic vitals line extracted from a multi-specialty progress note.',
    segments: [
      { text: '08/19/2022 – Primary Care Progress Note: ' },
      { text: 'BP: 138/74.', highlight: true },
      { text: ' Wt: 103 lbs. Ht: 59.5 in. Routine preventive screening discussed.' },
    ],
    teachingPoints: [
      'Isolate strictly the vital sign relevant to the diagnosis under discussion (BP: 138/74).',
      'Leave unrelated vitals (weight, height) unhighlighted unless evaluating obesity or metabolic syndrome.',
      'Distinguish verbatim supporting records from your synthesized diagnosis summary paragraph above.',
    ],
    commonMistake: 'Rewriting or paraphrasing the vital sign excerpt instead of preserving the exact ROR wording.',
  },
  {
    id: 'dm-neuropathy',
    specialty: 'Diabetes Mellitus',
    title: 'Subtle Diabetic Peripheral Neuropathy Finding',
    context: 'Demonstrating attention to minute clinical details inside thousands of pages of ROR.',
    segments: [
      { text: '11/04/2024 – Endocrinology Follow-up: ' },
      { text: 'HbA1c 8.4%.', highlight: true },
      { text: ' Applicant reported ' },
      { text: 'intermittent numbness and tingling in bilateral feet', highlight: true },
      { text: ' for six months. Physical exam noted ' },
      { text: 'decreased monofilament sensation distally.', highlight: true },
      { text: ' Prescribed ' },
      { text: 'metformin 1000 mg BID and gabapentin 300 mg nightly.', highlight: true },
      { text: ' Flu vaccine administered.' },
    ],
    teachingPoints: [
      'Capture glycemic control (HbA1c), subjective neuropathic symptoms, objective monofilament exam findings, and targeted pharmacotherapy.',
      'Flag subtle foot numbness/decreased sensation to evaluate whether diabetic peripheral neuropathy requires further testing or higher AMA Guides impairment (subject to physician review).',
      'Skip unrelated routine care such as vaccinations.',
    ],
    commonMistake: 'Overlooking brief mentions of distal numbness or monofilament deficits buried in primary care notes when reviewing large record packets.',
  },
  {
    id: 'gi-nsaid',
    specialty: 'Upper GI / Internal',
    title: 'NSAID-Associated Gastritis & Endoscopy',
    context: 'Linking orthopedic pain medication exposure to compensable consequence Upper GI pathology.',
    segments: [
      { text: '03/17/2025 – Gastroenterology Consultation: History of ' },
      { text: 'daily meloxicam and ibuprofen use for chronic low back pain', highlight: true },
      { text: ' since 2022. Reports postprandial ' },
      { text: 'epigastric burning and acid reflux.', highlight: true },
      { text: ' Prior EGD demonstrated ' },
      { text: 'moderate antral erythema and erosive gastritis; H. pylori negative.', highlight: true },
      { text: ' Started ' },
      { text: 'omeprazole 40 mg daily.', highlight: true },
    ],
    teachingPoints: [
      'Highlight the causal link (prolonged NSAID exposure for industrial musculoskeletal pain) alongside objective EGD confirmation and H. pylori negative status.',
      'Include acid-suppression therapy (PPI dose) as ongoing treatment evidence.',
      'Leave dates and administrative headers unhighlighted.',
    ],
    commonMistake: 'Omitting H. pylori status or NSAID exposure history, both of which are pivotal to Dr. Gupta’s causation and apportionment analysis.',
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
  { platform: 'Oceans-Provided Laptop', purpose: 'Exclusive local storage for templates, drafts, medical records & completed reports', provider: 'Oceans', category: 'Oceans' },
  { platform: 'Client Gmail', purpose: 'Primary communication with Dr. Gupta, report submissions & stakeholder correspondence', provider: 'Dr. Gupta', category: 'Client' },
  { platform: 'Google Calendar', purpose: 'Applicant evaluation schedule visibility and cross-checking', provider: 'Dr. Gupta', category: 'Client' },
  { platform: 'Google Meet', purpose: 'Live screen-sharing sessions for collaborative report edits with Dr. Gupta', provider: 'Google Account', category: 'Client' },
  { platform: 'Google Sheets (Evaluation DB)', purpose: 'Internal Supplemental & SIBTF assignment tracking (shared only with Dr. Gupta)', provider: 'Diver / Dr. Gupta', category: 'Client' },
  { platform: 'Arrowhead ShareFile', purpose: 'QME, Supplemental & SIBTF medical records, templates, schedules', provider: 'Arrowhead', category: 'Stakeholder' },
  { platform: 'PPMC Files', purpose: 'QME, Supplemental & occasional SIBTF records, templates, schedules', provider: 'PPMC', category: 'Stakeholder' },
  { platform: 'OrganizeMed Dashboard', purpose: 'SIBTF case dashboard and records (currently paused pending July 2026 rules)', provider: 'OrganizeMed', category: 'Stakeholder' },
  { platform: 'Microsoft Word', purpose: 'Drafting, formatting, bold/underline highlighting, and finalizing reports', provider: 'Local Install', category: 'Local & Reference' },
  { platform: 'Apple Preview', purpose: 'Routine local PDF viewing and medical record review (Adobe optional)', provider: 'Local macOS App', category: 'Local & Reference' },
  { platform: 'AMA Guides (Local PDF)', purpose: 'Standardized impairment rating chapters, tables, and classifications', provider: 'Local PDF', category: 'Local & Reference' },
  { platform: 'CA EAMS Public Portal', purpose: 'WCAB/ADJ number verification and industrial DOI / CT confirmation', provider: 'Public (CA DWC)', category: 'Local & Reference' },
  { platform: 'PubMed', purpose: 'Peer-reviewed clinical literature supporting causation and medical opinions', provider: 'Public (NIH)', category: 'Local & Reference' },
  { platform: 'ChatGPT / Gemini', purpose: 'Limited non-identifiable research, grammar & dashboard tools (ZERO PHI)', provider: 'Restricted Use', category: 'Local & Reference' },
];

export const MOCK_SUPPLEMENTAL_TRACKER = [
  { serial: 'SUP-101', applicant: 'Applicant Case A-014 (De-Identified)', dueDate: '2027-02-18', completedDate: '2026-12-12', status: 'Sent to Dr. Gupta', source: 'Arrowhead', eventId: 'EV-88412', folderRef: 'Local / Arrowhead / A-014' },
  { serial: 'SUP-102', applicant: 'Applicant Case P-089 (De-Identified)', dueDate: '2027-01-25', completedDate: '2026-12-14', status: 'Sent to Dr. Gupta', source: 'PPMC', eventId: 'EV-88450', folderRef: 'Local / PPMC / P-089' },
  { serial: 'SUP-103', applicant: 'Applicant Case A-021 (De-Identified)', dueDate: '2027-01-08', completedDate: '—', status: 'In Progress — ROR Review', source: 'Arrowhead', eventId: 'EV-88502', folderRef: 'Local / Arrowhead / A-021' },
  { serial: 'SUP-104', applicant: 'Applicant Case P-093 (De-Identified)', dueDate: '2026-12-29', completedDate: '—', status: 'Awaiting Missing Records', source: 'PPMC', eventId: 'EV-88519', folderRef: 'Local / PPMC / P-093' },
  { serial: 'SUP-105', applicant: 'Applicant Case A-027 (De-Identified)', dueDate: '2027-02-04', completedDate: '—', status: 'Clarifying Recipient', source: 'Arrowhead', eventId: 'EV-88544', folderRef: 'Local / Arrowhead / A-027' },
];

export const MOCK_SIBTF_TRACKER = [
  { serial: 'SIB-041', stakeholder: 'OrganizeMed', applicant: 'Applicant Case O-011 (De-Identified)', completedDate: '2026-06-18', status: 'Finalized — Pre-July 2026', notes: 'All 12 pre-existing categories supported; EAMS & Cover Letter attached.' },
  { serial: 'SIB-042', stakeholder: 'Arrowhead', applicant: 'Applicant Case A-008 (De-Identified)', completedDate: '2026-06-24', status: 'Finalized — Pre-July 2026', notes: '35% threshold verified via prior QME report; ophthalmic deferred to specialist.' },
  { serial: 'SIB-043', stakeholder: 'PPMC', applicant: 'Applicant Case P-004 (De-Identified)', completedDate: '2026-06-29', status: 'Prelim Complete — Awaiting Records', notes: 'Requested cardiology echo & labs; paused pending revised 2027 criteria.' },
  { serial: 'SIB-044', stakeholder: 'OrganizeMed', applicant: 'New Assignments', completedDate: '—', status: 'Paused (July 2026 Law)', notes: 'Resume once revised SIBTF qualification guidelines are confirmed in 2027.' },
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

export const WEEK1_CHECKLIST = [
  'Confirm Oceans laptop setup, Check Point SASE VPN connectivity, and Quo login via Oceans',
  'Confirm Client Gmail, Google Calendar access, and Arrowhead / PPMC / OrganizeMed portal logins',
  'Review Sniffles & Itch practice profile and Dr. Gupta’s Internal Medicine medical-legal scope',
  'Observe outgoing/training Diver preparing QME, AME, SIBTF, and Supplemental reports',
  'Learn incoming template anatomy (historian intake vs. Diver sections vs. Review of Records)',
  'Master the bold + underline highlighting rules in both supporting excerpts and ROR',
  'Review Evaluation Database (Google Sheets) structure and deadline prioritization framework',
  'Observe Quo clock-in/clock-out rhythm and point-wise Gmail report submission formatting',
];

export const WEEK2_CHECKLIST = [
  'Draft first independent preliminary and supplemental sample reports for calibration',
  'Practice chronological extraction of supporting records and spotting subtle findings (e.g., neuropathy)',
  'Compare self-drafted reports against previously finalized Dr. Gupta examples',
  'Document Dr. Gupta’s recurring amendments and stylistic preferences in personal notes',
  'Set up local Reference Library folders covering all 8 report categories & 8 clinical specialties',
  'Practice independent stakeholder follow-ups (missing records/history, misaddressed requests)',
  'Verify zero-PHI discipline across local folders, Apple Preview, and restricted AI usage',
  'Transition to independent case ownership with proactive 1–2 month deadline buffering',
];
