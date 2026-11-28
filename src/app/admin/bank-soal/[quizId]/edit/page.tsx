import { Suspense } from "react";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { BankSoalEditorRoute } from "../../editor-route";

export const metadata = { title: "Edit Kuis" };

export default function EditQuizPage({ params }: { params: Promise<{ quizId: string }> }) {
  return <Suspense fallback={<AuthShellFallback role="admin" />}><EditQuizContent params={params} /></Suspense>;
}

async function EditQuizContent({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = await params;
  return <BankSoalEditorRoute quizId={quizId} />;
}
