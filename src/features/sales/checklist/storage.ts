export function checklistStorageKey(hondaId: string, day: string) {
  return `grwm:demo:checklist:${encodeURIComponent(hondaId)}:${day}`;
}

export function restoreChecklist(raw: string | null, validNumbers: readonly number[]) {
  if (!raw) return new Set<number>();

  try {
    const saved: unknown = JSON.parse(raw);
    if (!Array.isArray(saved)) return new Set<number>();
    return new Set(validNumbers.filter((number) => saved.includes(number)));
  } catch {
    return new Set<number>();
  }
}
