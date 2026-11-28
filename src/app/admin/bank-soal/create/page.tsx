import { Suspense } from "react";
import { AuthShellFallback } from "@/components/shared/auth-shell-fallback";
import { BankSoalEditorRoute } from "../editor-route";

export const metadata = { title: "Buat Kuis" };

export default function CreateQuizPage() {
  return <Suspense fallback={<AuthShellFallback role="admin" />}><BankSoalEditorRoute /></Suspense>;
}
