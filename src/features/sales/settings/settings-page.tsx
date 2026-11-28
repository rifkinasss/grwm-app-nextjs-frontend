import { BriefcaseBusiness, Building2, IdCard, Info, KeyRound, ShieldCheck, Store, UserRound } from "lucide-react";
import { LogoutButton } from "@/components/shared/logout-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getProfileInitials, getSalesPositionLabel } from "@/features/sales/profile-display";
import type { Profile } from "@/lib/auth/profile";

export function SettingsPage({ profile, dealerName, demoMode }: {
  profile: Profile;
  dealerName: string | null;
  demoMode: boolean;
}) {
  const positionLabel = getSalesPositionLabel(profile.position_code, demoMode);
  const fields = [
    { label: "Honda ID", value: profile.legacy_honda_id, icon: IdCard },
    { label: "Kode Dealer", value: profile.dealer_code, icon: Building2 },
    { label: "Jabatan", value: positionLabel, icon: BriefcaseBusiness },
    { label: "Nama Dealer", value: dealerName, icon: Store },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-[28px]">Pengaturan</h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">Lihat profil dan kelola keamanan akun GRWM.</p>
      </header>

      <Tabs defaultValue="profil" className="gap-4">
        <TabsList aria-label="Pengaturan akun" className="grid w-full grid-cols-2 rounded-xl border bg-card group-data-horizontal/tabs:min-h-12 sm:w-[280px]">
          <TabsTrigger value="profil" className="gap-2 font-semibold data-active:bg-red-50 data-active:text-primary">
            <UserRound aria-hidden="true" /> Profil
          </TabsTrigger>
          <TabsTrigger value="keamanan" className="gap-2 font-semibold data-active:bg-red-50 data-active:text-primary">
            <ShieldCheck aria-hidden="true" /> Keamanan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profil" className="space-y-4">
          <section aria-labelledby="settings-profile" className="overflow-hidden rounded-2xl border bg-card">
            <div aria-hidden="true" className="h-20 bg-linear-to-r from-[#b90012] via-[#e60012] to-[#fa4356] sm:h-28" />
            <div className="relative px-4 pb-6 text-center sm:pb-8">
              <span aria-hidden="true" className="mx-auto -mt-9 grid size-[72px] place-items-center rounded-full border-4 border-card bg-red-50 text-2xl font-extrabold text-primary shadow-sm sm:-mt-11 sm:size-[88px] sm:text-3xl">
                {getProfileInitials(profile.display_name) || <UserRound />}
              </span>
              <h2 id="settings-profile" className="mt-3 text-xl font-extrabold break-words sm:text-[26px]">{profile.display_name}</h2>
              {positionLabel && <p className="mt-2 inline-block rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold break-words text-primary">{positionLabel}</p>}
              {dealerName && <p className="mt-3 text-xs break-words text-muted-foreground">{dealerName}</p>}
            </div>
          </section>

          <section aria-labelledby="settings-account" className="rounded-2xl border bg-card p-4 sm:p-6">
            <h2 id="settings-account" className="text-lg font-extrabold">Informasi Akun</h2>
            <dl className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2">
              {fields.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex min-w-0 items-center gap-3 rounded-xl border bg-muted/40 p-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-card text-muted-foreground"><Icon className="size-5" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="mt-1 font-bold break-words">{value || "Belum tersedia"}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <p>{demoMode ? "Profil ini memakai data contoh lokal." : "Hubungi pengelola GRWM jika informasi akun perlu diperbarui."}</p>
            </div>
          </section>
        </TabsContent>

        <TabsContent value="keamanan">
          <section aria-labelledby="settings-security" className="divide-y rounded-2xl border bg-card px-4 sm:px-6">
            <h2 id="settings-security" className="py-4 text-lg font-extrabold">Keamanan Akun</h2>
            <div className="flex items-start gap-3 py-4">
              <KeyRound className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-bold">Ubah password</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Perubahan password belum tersedia di GRWM. Hubungi pengelola jika perlu mengatur ulang password.</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <h3 className="font-bold">Sesi akun</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{demoMode ? "Mode demo lokal berjalan tanpa sesi login." : "Akhiri sesi akun GRWM."}</p>
              </div>
              {!demoMode && <LogoutButton variant="outline" />}
            </div>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}
