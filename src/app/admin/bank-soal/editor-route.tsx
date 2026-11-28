import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AppShell } from "@/components/shared/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { QuizEditorPage } from "@/features/admin-modules/components/quiz-editor-page";
import { adminDemoProfile } from "@/features/dashboard-demo/fixtures";
import { isDashboardDemoEnabled } from "@/lib/dashboard-demo";
import { requireRole } from "@/lib/auth/require-role";

export async function BankSoalEditorRoute({ quizId }: { quizId?: string }) {
  await connection();
  const demoMode = isDashboardDemoEnabled();
  const profile = demoMode ? adminDemoProfile : (await requireRole("admin")).profile;
  const previewData = demoMode ? (await import("@/features/admin-modules/data/preview")).adminModulePreviewData : null;
  const initialQuiz = quizId ? previewData?.bank.quizzes.find((quiz) => quiz.id === quizId) : undefined;
  if (quizId && demoMode && !initialQuiz && !quizId.startsWith("DEMO-LOCAL-")) notFound();

  return <AppShell profile={profile} role="admin" demoMode={demoMode}>
    {previewData ? <QuizEditorPage initialQuiz={initialQuiz} quizId={quizId} /> : <Card className="rounded-2xl border-[#e2e8f0]"><CardContent className="p-6 text-sm text-[#64748b]">Bank Soal belum terhubung ke backend. Form ini belum menyimpan perubahan pada akun live.</CardContent></Card>}
  </AppShell>;
}
