import Image from "next/image";
import styles from "./auth-shell-fallback.module.css";

export function AuthShellFallback({ role }: { role: "sales" | "admin" }) {
  return (
    <div className={`grid min-h-dvh place-items-center bg-background px-4 py-8 ${styles.screen} ${role === "admin" ? "grwm-admin" : "grwm-sales"}`}>
      <div className="w-full max-w-[340px] rounded-3xl border bg-card px-6 pt-9 pb-8 text-center shadow-[0_14px_44px_rgba(23,32,51,.07)] sm:px-10 sm:pt-11 sm:pb-10">
        <Image
          src="/brand/grwm-logo.webp"
          alt="GRWM Get Ready With Me"
          width={392}
          height={142}
          loading="eager"
          unoptimized
          className="mx-auto h-auto w-[158px] sm:w-[176px]"
        />
        <div aria-hidden="true" className="relative mx-auto mt-7 h-1 w-36 overflow-hidden rounded-full bg-accent">
          <span className={`${styles.indicator} absolute inset-y-0 left-0 w-1/3 rounded-full bg-primary`} />
        </div>
        <p role="status" className="mt-3 text-sm font-medium text-muted-foreground">Memuat halaman…</p>
      </div>
    </div>
  );
}
