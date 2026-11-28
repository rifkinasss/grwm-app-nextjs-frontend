export function isDashboardDemoEnabled(
  nodeEnv = process.env.NODE_ENV,
  enabled = process.env.GRWM_DASHBOARD_DEMO_ENABLED,
  supabaseConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
) {
  return nodeEnv === "development" && enabled === "true" && !supabaseConfigured;
}
