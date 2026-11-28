import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Lupa Password" };

export default function ForgotPasswordPage() {
  return <>
    <h1 className="auth-heading">Lupa password?</h1>
    <p className="auth-subtitle">Masukkan email akun Anda untuk memulai pemulihan password.</p>
    <div className="auth-preview-message" role="status">Pratinjau UI saja. Form ini belum mengirim email.</div>
    <div className="auth-recovery-field">
      <Label className="auth-field" htmlFor="recovery-email">Email terdaftar</Label>
      <Input id="recovery-email" type="email" autoComplete="email" placeholder="Masukkan email terdaftar" className="auth-recovery-input" />
    </div>
    <Button type="button" disabled className="auth-submit">Pemulihan belum diaktifkan</Button>
    <Link href="/login" className="auth-back-link"><ArrowLeft aria-hidden="true" />Kembali ke login</Link>
    <p className="auth-footer">GRWM — Get Ready With Me</p>
  </>;
}
