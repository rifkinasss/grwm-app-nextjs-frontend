"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function useLogout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function logout() {
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Logout failed");
      router.replace("/login");
      router.refresh();
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return { logout, pending, failed };
}

export function LogoutButton({ compact = false, variant = "ghost" }: {
  compact?: boolean;
  variant?: "ghost" | "outline";
}) {
  const { logout, pending, failed } = useLogout();

  return (
    <>
      <Button
        type="button"
        variant={variant}
        disabled={pending}
        title={compact ? "Keluar" : undefined}
        aria-label={compact ? "Keluar" : undefined}
        className={compact ? "justify-center px-2" : "justify-start gap-3"}
        onClick={logout}
      >
        <LogOut className="size-4" aria-hidden="true" />
        {!compact && (pending ? "Keluar…" : "Keluar")}
      </Button>
      {failed && <p role="alert" className="text-xs text-primary">Gagal keluar. Coba lagi.</p>}
    </>
  );
}
