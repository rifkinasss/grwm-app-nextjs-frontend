"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/shared/native-select";
import type { QuizPreview } from "../data/preview";
import { pendingEditQuizStorageKey, pendingQuizStorageKey } from "../data/quiz-preview-storage";

const field = "h-10 min-w-0 rounded-[10px] border-[#dbe2ec] bg-white text-xs shadow-none focus-visible:border-[#e60012] focus-visible:ring-[#e60012]/15";
const blankQuestion = (): QuizPreview["questions"][number] => ({ prompt: "", choices: ["", "", "", ""], answer: 0, weight: 1, explanation: "" });
const subscribe = () => () => {};
const getPendingEditSnapshot = () => sessionStorage.getItem(pendingEditQuizStorageKey);
const getServerSnapshot = () => null;

function readPendingQuiz(raw: string | null, quizId?: string): QuizPreview | undefined {
  if (!raw || !quizId) return undefined;
  try {
    const quiz = JSON.parse(raw) as QuizPreview;
    return quiz.id === quizId && typeof quiz.title === "string" && Array.isArray(quiz.questions) && quiz.questions.every((question) => typeof question.prompt === "string" && Array.isArray(question.choices) && question.choices.length === 4) ? quiz : undefined;
  } catch {
    return undefined;
  }
}

export function QuizEditorPage({ initialQuiz, quizId }: { initialQuiz?: QuizPreview; quizId?: string }) {
  const pendingQuiz = useSyncExternalStore(subscribe, getPendingEditSnapshot, getServerSnapshot);
  const quiz = initialQuiz ?? readPendingQuiz(pendingQuiz, quizId);
  if (quizId && !quiz) return <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Draft lokal tidak ditemukan di sesi browser. Kembali ke Bank Soal untuk memilih kuis lagi.</p>;
  return <QuizEditorForm key={quizId ?? "new-quiz"} initialQuiz={quiz} quizId={quizId} />;
}

function QuizEditorForm({ initialQuiz, quizId }: { initialQuiz?: QuizPreview; quizId?: string }) {
  const router = useRouter();
  const [title, setTitle] = useState(initialQuiz?.title ?? "");
  const [description, setDescription] = useState(initialQuiz?.description ?? "");
  const [target, setTarget] = useState(initialQuiz?.target === "Sales Counter" ? "SALES_COUNTER" : initialQuiz?.target === "Salesman" ? "SALESMAN" : "ALL");
  const [duration, setDuration] = useState(String(initialQuiz?.duration ?? 20));
  const [passing, setPassing] = useState(String(initialQuiz?.passing ?? 70));
  const [startsAt, setStartsAt] = useState(initialQuiz?.startsAt === "—" ? "" : initialQuiz?.startsAt.replace(" ", "T") ?? "");
  const [endsAt, setEndsAt] = useState(initialQuiz?.endsAt === "—" ? "" : initialQuiz?.endsAt.replace(" ", "T") ?? "");
  const [discussionPolicy, setDiscussionPolicy] = useState<QuizPreview["discussionPolicy"]>(initialQuiz?.discussionPolicy ?? "DISABLED");
  const [discussionOpenAt, setDiscussionOpenAt] = useState(initialQuiz?.discussionOpenAt ?? "");
  const [questions, setQuestions] = useState<QuizPreview["questions"]>(initialQuiz?.questions.map((question) => ({ ...question, choices: [...question.choices] as typeof question.choices })) ?? [blankQuestion()]);

  function updateQuestion(index: number, patch: Partial<QuizPreview["questions"][number]>) {
    setQuestions((current) => current.map((question, position) => position === index ? { ...question, ...patch } : question));
  }

  function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const quiz: QuizPreview = {
      id: quizId ?? `DEMO-LOCAL-${crypto.randomUUID()}`,
      title: title.trim(), description: description.trim(), status: "DRAFT", questionCount: questions.length,
      target: target === "ALL" ? "Semua Sales" : target === "SALES_COUNTER" ? "Sales Counter" : "Salesman",
      duration: Number(duration), passing: Number(passing), startsAt: startsAt.replace("T", " ") || "—",
      endsAt: endsAt.replace("T", " ") || "—", discussionPolicy, discussionOpenAt, questions,
    };
    sessionStorage.setItem(pendingQuizStorageKey, JSON.stringify(quiz));
    router.push("/admin/bank-soal");
  }

  return <section className="min-w-0 space-y-5" aria-labelledby="quiz-editor-title">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><Link href="/admin/bank-soal" className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748b] hover:text-[#172033]"><ArrowLeft className="size-4" />Kembali ke Bank Soal</Link><h1 id="quiz-editor-title" className="mt-3 text-2xl font-extrabold text-[#172033]">{quizId ? "Edit Kuis" : "Buat Kuis Baru"}</h1><p className="mt-1 text-sm text-[#64748b]">Atur informasi, jadwal, soal, dan kunci jawaban.</p></div>
      <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">Draft pratinjau lokal</span>
    </div>
    <form onSubmit={saveDraft} className="grid min-w-0 gap-5">
      <Card className="rounded-2xl border-[#e2e8f0] shadow-sm"><CardHeader><CardTitle className="text-base">Informasi Kuis</CardTitle></CardHeader><CardContent className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs font-bold sm:col-span-2">Judul Kuis<Input className={field} value={title} minLength={4} required onChange={(event) => setTitle(event.target.value)} /></label>
        <label className="grid gap-1.5 text-xs font-bold sm:col-span-2">Deskripsi<textarea className={`${field} border min-h-24 p-3`} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
        <label className="grid gap-1.5 text-xs font-bold">Target Sales<NativeSelect className={field} value={target} onChange={(event) => setTarget(event.target.value)}><option value="ALL">Semua Sales</option><option value="SALES_COUNTER">Sales Counter</option><option value="SALESMAN">Salesman</option></NativeSelect></label>
        <label className="grid gap-1.5 text-xs font-bold">Durasi (menit)<Input className={field} type="number" min={1} max={180} value={duration} required onChange={(event) => setDuration(event.target.value)} /></label>
        <label className="grid gap-1.5 text-xs font-bold">Nilai Lulus<Input className={field} type="number" min={0} max={100} value={passing} required onChange={(event) => setPassing(event.target.value)} /></label>
        <label className="grid gap-1.5 text-xs font-bold">Mulai (WITA, opsional)<Input className={field} type="datetime-local" value={startsAt} onChange={(event) => setStartsAt(event.target.value)} /></label>
        <label className="grid gap-1.5 text-xs font-bold">Berakhir (WITA, opsional)<Input className={field} type="datetime-local" value={endsAt} onChange={(event) => setEndsAt(event.target.value)} /></label>
        <label className="grid gap-1.5 text-xs font-bold">Kebijakan Pembahasan<NativeSelect className={field} value={discussionPolicy} onChange={(event) => setDiscussionPolicy(event.target.value as QuizPreview["discussionPolicy"])}><option value="DISABLED">Tidak ditampilkan</option><option value="AFTER_SUBMIT">Setelah kuis selesai</option><option value="AFTER_CLOSE">Setelah periode ditutup</option><option value="SCHEDULED">Pada tanggal tertentu</option></NativeSelect></label>
        {discussionPolicy === "SCHEDULED" && <label className="grid gap-1.5 text-xs font-bold">Pembahasan Dibuka (WITA)<Input className={field} type="datetime-local" value={discussionOpenAt} required onChange={(event) => setDiscussionOpenAt(event.target.value)} /></label>}
      </CardContent></Card>
      <Card className="rounded-2xl border-[#e2e8f0] shadow-sm"><CardHeader className="flex flex-row items-center justify-between gap-3"><div><CardTitle className="text-base">Soal Pilihan Ganda</CardTitle><p className="mt-1 text-xs text-[#64748b]">Tambahkan pertanyaan, empat pilihan, kunci, dan pembahasan.</p></div><Button type="button" variant="outline" onClick={() => setQuestions((current) => [...current, blankQuestion()])}><Plus className="mr-2 size-4" />Tambah Soal</Button></CardHeader><CardContent className="grid gap-4">
        {questions.map((question, index) => <fieldset key={index} className="grid min-w-0 gap-4 rounded-xl border border-[#e2e8f0] p-4"><div className="flex flex-wrap items-center justify-between gap-3"><legend className="text-sm font-bold text-[#172033]">Soal {index + 1}</legend><div className="flex gap-1"><Button type="button" size="sm" variant="outline" disabled={index === 0} aria-label={`Pindahkan soal ${index + 1} ke atas`} onClick={() => setQuestions((current) => { const next = [...current]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; return next; })}><ArrowUp className="size-4" /></Button><Button type="button" size="sm" variant="outline" disabled={index === questions.length - 1} aria-label={`Pindahkan soal ${index + 1} ke bawah`} onClick={() => setQuestions((current) => { const next = [...current]; [next[index], next[index + 1]] = [next[index + 1], next[index]]; return next; })}><ArrowDown className="size-4" /></Button><Button type="button" size="sm" variant="outline" aria-label={`Hapus soal ${index + 1}`} onClick={() => setQuestions((current) => current.filter((_, questionIndex) => questionIndex !== index))}><Trash2 className="mr-1 size-4" />Hapus</Button></div></div>
          <label className="grid gap-1.5 text-xs font-bold">Pertanyaan<textarea className={`${field} border min-h-24 p-3`} required value={question.prompt} onChange={(event) => updateQuestion(index, { prompt: event.target.value })} /></label>
          <div className="grid gap-3 sm:grid-cols-2">{question.choices.map((choice, choiceIndex) => <label key={choiceIndex} className="grid gap-1.5 text-xs font-bold">Pilihan {String.fromCharCode(65 + choiceIndex)}<Input className={field} required value={choice} onChange={(event) => { const choices = [...question.choices] as typeof question.choices; choices[choiceIndex] = event.target.value; updateQuestion(index, { choices }); }} /></label>)}</div>
          <div className="grid gap-3 sm:grid-cols-2"><label className="grid gap-1.5 text-xs font-bold">Jawaban Benar<NativeSelect className={field} value={question.answer} onChange={(event) => updateQuestion(index, { answer: Number(event.target.value) })}>{["A", "B", "C", "D"].map((choice, choiceIndex) => <option key={choice} value={choiceIndex}>{choice}</option>)}</NativeSelect></label><label className="grid gap-1.5 text-xs font-bold">Bobot Soal<Input className={field} type="number" min={1} value={question.weight} onChange={(event) => updateQuestion(index, { weight: Math.max(1, Number(event.target.value)) })} /></label></div>
          <label className="grid gap-1.5 text-xs font-bold">Pembahasan<textarea className={`${field} border min-h-20 p-3`} value={question.explanation} maxLength={5000} onChange={(event) => updateQuestion(index, { explanation: event.target.value })} /></label>
        </fieldset>)}
        {!questions.length && <p className="rounded-xl border border-dashed border-[#dbe2ec] p-6 text-center text-sm text-[#64748b]">Belum ada soal. Tambahkan soal untuk menyusun kuis.</p>}
      </CardContent></Card>
      <div className="sticky bottom-3 z-10 flex justify-end gap-2 rounded-xl border border-[#e2e8f0] bg-white/95 p-3 shadow-lg backdrop-blur"><Button type="button" variant="outline" onClick={() => router.push("/admin/bank-soal")}>Batal</Button><Button type="submit"><Save className="mr-2 size-4" />Simpan Draft Pratinjau</Button></div>
    </form>
  </section>;
}
