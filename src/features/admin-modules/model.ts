import type { LeaderboardPreviewRow, RoleplayPreview } from "./data/preview";

export function calculateLeaderboardParticipation(components: LeaderboardPreviewRow["components"]) {
  const available = components.filter((item) => item.expected > 0 && item.weight > 0);
  const weight = available.reduce((total, item) => total + item.weight, 0);
  if (!weight) return null;
  const score = available.reduce((total, item) => total + item.weight * Math.min(1, item.completed / item.expected), 0) / weight;
  return Math.round(score * 1000) / 10;
}

export function calculateRoleplayResult(scores: RoleplayPreview["scores"]) {
  if (scores.length !== 21 || scores.some((score) => score !== null && score !== 0 && score !== 1)) return { status: "INVALID", nilai: null, point: null, result: null };
  if (scores.some((score) => score === null)) return { status: "INCOMPLETE", nilai: null, point: null, result: null };
  const nilai = scores.reduce<number>((sum, score) => sum + (score ?? 0), 0);
  const point = nilai / 19;
  return { status: "COMPLETED", nilai, point, result: point >= .9 ? "PLATINUM" : point >= .75 ? "GOLD" : point >= .6 ? "SILVER" : "BRONZE" };
}
