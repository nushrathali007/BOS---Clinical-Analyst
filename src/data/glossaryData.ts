export interface GlossaryTerm {
  abbr: string;
  meaning: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { abbr: 'QME', meaning: 'Qualified Medical Evaluator' },
  { abbr: 'AME', meaning: 'Agreed Medical Evaluator' },
  { abbr: 'SIBTF', meaning: 'Subsequent Injuries Benefits Trust Fund' },
  { abbr: 'WCAB', meaning: 'Workers’ Compensation Appeals Board' },
  { abbr: 'EAMS', meaning: 'Electronic Adjudication Management System' },
  { abbr: 'ROR', meaning: 'Review of Records' },
  { abbr: 'AA', meaning: 'Applicant’s Attorney' },
  { abbr: 'DA', meaning: 'Defense Attorney' },
  { abbr: 'MMI', meaning: 'Maximum Medical Improvement' },
  { abbr: 'P&S', meaning: 'Permanent and Stationary' },
  { abbr: 'WPI', meaning: 'Whole Person Impairment' },
  { abbr: 'ADLs', meaning: 'Activities of Daily Living' },
  { abbr: 'CT', meaning: 'Cumulative Trauma' },
  { abbr: 'DOI', meaning: 'Date of Injury' },
  { abbr: 'CL', meaning: 'Cover Letter' },
];

export const GLOSSARY_MAP: Record<string, string> = Object.fromEntries(
  GLOSSARY_TERMS.map((t) => [t.abbr, t.meaning])
);
