type SupabaseEnvironment = Partial<Pick<NodeJS.ProcessEnv, "NEXT_PUBLIC_SUPABASE_URL" | "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" | "SUPABASE_SECRET_KEY">>;

const currentEnvironment: SupabaseEnvironment = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
};

export function isSupabaseSsrConfigured(env: SupabaseEnvironment = currentEnvironment) {
  return Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

export function isSupabaseConfigured(env: SupabaseEnvironment = currentEnvironment) {
  return isSupabaseSsrConfigured(env) && Boolean(env.SUPABASE_SECRET_KEY);
}
