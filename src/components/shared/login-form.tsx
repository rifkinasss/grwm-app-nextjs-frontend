"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Login gagal.");
      router.replace(result.redirectTo);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Login sementara tidak tersedia.");
    } finally {
      setPending(false);
    }
  }

  return <>
    <h1 className="auth-heading">Selamat datang di GRWM!</h1>
    <p className="auth-subtitle">Masukkan akun Anda untuk melanjutkan.</p>
    <form className="auth-form" onSubmit={submit}>
      <div className="auth-field">
        <Label htmlFor="identifier">Honda ID / Username</Label>
        <span className="auth-input-wrap">
          <UserRound className="auth-input-icon" aria-hidden="true" />
          <Input id="identifier" name="identifier" autoComplete="username" placeholder="Masukkan Honda ID atau username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} required />
        </span>
      </div>
      <div className="auth-field">
        <Label htmlFor="password">Password</Label>
        <span className="auth-input-wrap">
          <LockKeyhole className="auth-input-icon" aria-hidden="true" />
          <Input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Masukkan password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <Button type="button" variant="ghost" size="icon" className="auth-password-toggle" aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
            {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </Button>
        </span>
      </div>
      <div className="auth-link-row"><Link className="auth-link" href="/forgot-password">Lupa password?</Link></div>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <Button type="submit" disabled={pending} className="auth-submit">
        <span>{pending ? "Memeriksa akun…" : "Masuk"}</span>
        {!pending && <ArrowRight aria-hidden="true" />}
      </Button>
    </form>
    <p className="auth-footer">GRWM — Get Ready With Me</p>
  </>;
}
