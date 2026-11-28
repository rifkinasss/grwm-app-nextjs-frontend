import type { ReactNode } from "react";
import { Layers3, LogIn, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import "./auth.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="auth-page">
    <Card className="auth-shell ring-0 shadow-none">
      <section className="auth-brand" aria-label="Tentang GRWM">
        <div className="auth-brand-head">
          <span className="auth-brand-logo"><Layers3 aria-hidden="true" /></span>
          <span><strong className="auth-wordmark">GRWM</strong><small>Get Ready With Me</small></span>
        </div>
        <div className="auth-brand-content">
          <span className="auth-hero-icon"><ShieldCheck aria-hidden="true" /></span>
          <h2>Kelola aktivitas pembelajaran Sales dengan lebih mudah.</h2>
          <p>Pantau Sales, kelola kuis, lihat leaderboard, dan unduh laporan aktivitas GRWM dalam satu dashboard.</p>
          <div className="auth-chips"><span>Monitoring Sales</span><span>Bank Soal</span><span>Laporan</span></div>
        </div>
        <p className="auth-copyright">GRWM © 2026 · Astra Motor Kaltim 1</p>
      </section>
      <section className="auth-form-side">
        <div className="auth-form-emblem"><LogIn aria-hidden="true" /></div>
        {children}
      </section>
    </Card>
  </div>;
}
