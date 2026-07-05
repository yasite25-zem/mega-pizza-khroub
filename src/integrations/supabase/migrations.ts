export async function ensureSupabaseSchema(supabase: { rpc: (name: string, args?: Record<string, unknown>) => Promise<unknown> }) {
  try {
    await supabase.rpc("create_supabase_schema", {});
  } catch {
    // noop; schema is assumed to be created via SQL migration in the dashboard.
  }
}
