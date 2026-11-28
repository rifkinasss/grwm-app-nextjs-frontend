export function canAccessSalesChecklist(position: string | null) {
  return position?.trim().toLowerCase() === "sales counter";
}

export function getSalesSearchPath(query: string, checklistEligible: boolean) {
  const keyword = query.trim().toLowerCase();
  if (/non[ -]?sales.*playbook/.test(keyword)) return "/sales/non-sales-playbook";
  if (/sop|panduan|playbook/.test(keyword)) return "/sales/playbook";
  if (/kuis/.test(keyword)) return "/sales/kuis-cdb";
  if (/cdb|kamus/.test(keyword)) return "/sales/kamus-cdb";
  if (/checklist|checkpoint/.test(keyword)) return checklistEligible ? "/sales/checklist" : null;
  if (/journey/.test(keyword)) return "/sales/journey";
  if (/roleplay/.test(keyword)) return "/sales/roleplay";
  return null;
}
