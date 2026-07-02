const fallbackSupabaseUrl = "https://nlvnxehpnvysdvapmnyq.supabase.co";
const fallbackSupabasePublishableKey = "sb_publishable_6N6J6FfBr2Lb2cscfxh9Dg_cy3uOhkN";

export function hasSupabaseConfig() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      (fallbackSupabaseUrl && fallbackSupabasePublishableKey),
  );
}

export function getSupabaseConfig() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || fallbackSupabaseUrl;
  const supabasePublishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || fallbackSupabasePublishableKey;

  return {
    supabaseUrl,
    supabasePublishableKey,
  };
}
