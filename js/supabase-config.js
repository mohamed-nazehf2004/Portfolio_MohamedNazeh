/**
 * Public Supabase Configuration
 * --------------------------------------------------------------------------
 * IMPORTANT SECURITY NOTE:
 * - Only put your Supabase Project URL and public ANON key here.
 * - NEVER put your `service_role` key or `RESEND_API_KEY` in client-side JS.
 * - Keep `RESEND_API_KEY` strictly inside Supabase Edge Function secrets.
 *
 * Replace the placeholder values below when deploying your Supabase backend.
 */
window.PORTFOLIO_CONFIG = {
  SUPABASE_URL: 'YOUR_SUPABASE_PROJECT_URL',
  SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY',
  NOTIFY_FUNCTION_NAME: 'notify-testimonial',
  ADMIN_EMAIL: 'mohamednazehelkholy@gmail.com'
};

window.isSupabaseConfigured = function () {
  var cfg = window.PORTFOLIO_CONFIG || {};
  return Boolean(
    cfg.SUPABASE_URL &&
    cfg.SUPABASE_ANON_KEY &&
    cfg.SUPABASE_URL.indexOf('YOUR_SUPABASE') === -1 &&
    cfg.SUPABASE_ANON_KEY.indexOf('YOUR_SUPABASE') === -1 &&
    /^https:\/\/.+\.supabase\.co\/?$/i.test(cfg.SUPABASE_URL.trim())
  );
};
