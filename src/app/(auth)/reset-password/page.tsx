import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Atur Password" };

export default function ResetPasswordPage() {
  return <>
    <h1 className="auth-heading">Atur password baru</h1>
    <p className="auth-subtitle">Gunakan tautan pemulihan akun untuk mengatur password baru.</p>
    <div className="auth-preview-message" role="status">Pratinjau UI saja. Password dan sesi akun tidak diubah.</div>
    <div className="auth-recovery-field">
      <Label className="auth-field" htmlFor="new-password">Password baru</Label>
      <Input id="new-password" type="password" autoComplete="new-password" className="auth-recovery-input" />
    </div>
    <div className="auth-recovery-field">
      <Label className="auth-field" htmlFor="confirm-password">Ulangi password baru</Label>
      <Input id="confirm-password" type="password" autoComplete="new-password" className="auth-recovery-input" />
    </div>
    <Button type="button" disabled className="auth-submit">Reset password belum diaktifkan</Button>
    <Link href="/login" className="auth-back-link"><ArrowLeft aria-hidden="true" />Kembali ke login</Link>
    <p className="auth-footer">GRWM — Get Ready With Me</p>
  </>;
}
