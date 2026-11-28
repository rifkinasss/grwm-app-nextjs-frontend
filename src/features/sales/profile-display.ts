export function getProfileInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2)
    .map((part) => Array.from(part)[0] ?? "")
    .join("")
    .toLocaleUpperCase("id-ID");
}

export function getSalesPositionLabel(positionCode: string | null, demoMode: boolean) {
  return demoMode && positionCode === "Sales Counter" ? "Sales Counter S0" : positionCode;
}
