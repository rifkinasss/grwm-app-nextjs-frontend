import { NextResponse } from "next/server";
import { z } from "zod";
import { getSalesByHondaId } from "@/lib/google-sheets/client";
import {
  SheetsConfigurationError,
  SheetsContractError,
  SheetsUnavailableError,
} from "@/lib/google-sheets/contracts";
import { consumeLoginAttempt } from "@/lib/auth/rate-limit";
import { recordAuthEvent } from "@/lib/auth/audit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { resolveLoginIdentity, type LoginIdentity } from "@/lib/auth/identity";

const loginSchema = z
  .object({
    identifier: z.string().trim().min(1).max(80),
    password: z.string().min(1).max(256),
  })
  .strict();

const denied = () =>
  NextResponse.json(
    { error: "Username/Honda ID atau password tidak sesuai." },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );
const unavailable = () =>
  NextResponse.json(
    { error: "Login sementara tidak tersedia. Coba lagi nanti." },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return NextResponse.json(
          { error: "Permintaan tidak valid." },
          { status: 403 },
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Permintaan tidak valid." },
        { status: 403 },
      );
    }
  }

  const body = loginSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return denied();

  const identifier = body.data.identifier;
  if (!/^[a-zA-Z0-9._-]{1,80}$/.test(identifier)) return denied();
  const normalizedUsername = identifier.toLowerCase();

  const retryAfter = consumeLoginAttempt(normalizedUsername);
  if (retryAfter) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Tunggu sebelum mencoba lagi." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  let supabase:
    | Awaited<ReturnType<typeof createSupabaseServerClient>>
    | undefined;
  try {
    const admin = createSupabaseAdminClient();
    const [salesLookup, adminLookup] = await Promise.all([
      admin
        .from("profiles")
        .select("id,role,account_status")
        .eq("legacy_honda_id", identifier)
        .maybeSingle(),
      admin
        .from("profiles")
        .select("id,role,account_status")
        .eq("legacy_admin_username", normalizedUsername)
        .maybeSingle(),
    ]);
    if (salesLookup.error || adminLookup.error)
      throw new Error("SUPABASE_UNAVAILABLE");
    const mapped = resolveLoginIdentity(
      salesLookup.data as LoginIdentity | null,
      adminLookup.data as LoginIdentity | null,
    );
    if (!mapped || mapped.account_status !== "active") return denied();

    const { data: authRecord, error: authLookupError } =
      await admin.auth.admin.getUserById(mapped.id);
    const email = authRecord.user?.email;
    if (
      authLookupError ||
      !authRecord.user ||
      !email ||
      !authRecord.user.email_confirmed_at
    )
      return denied();

    supabase = await createSupabaseServerClient();
    const { data: signedIn, error: signInError } =
      await supabase.auth.signInWithPassword({
        email,
        password: body.data.password,
      });
    if (signInError || signedIn.user?.id !== mapped.id) return denied();

    const { data: current, error: currentError } = await admin
      .from("profiles")
      .select(
        "id,role,account_status,legacy_honda_id,legacy_admin_username,display_name,dealer_code,position_code",
      )
      .eq("id", mapped.id)
      .maybeSingle();
    if (
      currentError ||
      !current ||
      current.account_status !== "active" ||
      current.role !== mapped.role
    ) {
      await supabase.auth.signOut();
      return denied();
    }

    if (mapped.role === "sales") {
      const sales = await getSalesByHondaId(identifier);
      if (
        !sales ||
        sales.hondaId !== current.legacy_honda_id ||
        sales.email !== email.toLowerCase()
      ) {
        await supabase.auth.signOut();
        await recordAuthEvent(
          "login_identity_mismatch",
          mapped.id,
          mapped.role,
        );
        return denied();
      }
    }

    await recordAuthEvent("login_succeeded", mapped.id, mapped.role);
    return NextResponse.json(
      {
        profile: {
          id: current.id,
          role: current.role,
          displayName: current.display_name,
          dealerCode: current.dealer_code,
          positionCode: current.position_code,
        },
        redirectTo: `/${current.role}/dashboard`,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (
      error instanceof SheetsConfigurationError ||
      error instanceof SheetsUnavailableError
    ) {
      if (supabase) await supabase.auth.signOut();
      return unavailable();
    }
    if (error instanceof SheetsContractError) {
      if (supabase) await supabase.auth.signOut();
      await recordAuthEvent("login_data_contract_error", undefined);
      return unavailable();
    }
    if (error instanceof Error && error.message === "SUPABASE_NOT_CONFIGURED")
      return unavailable();
    if (supabase) await supabase.auth.signOut();
    return unavailable();
  }
}
