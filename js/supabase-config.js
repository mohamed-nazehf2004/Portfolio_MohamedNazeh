/**
 * Public Supabase Configuration
 * --------------------------------------------------------------------------
 * IMPORTANT SECURITY NOTE:
 * - Only put your Supabase Project URL and public ANON / publishable key here.
 * - NEVER put your `service_role` key or `RESEND_API_KEY` in client-side JS.
 * - Keep `RESEND_API_KEY` strictly inside Supabase Edge Function secrets.
 *
 * Replace the placeholder values below when deploying your Supabase backend.
 */
window.PORTFOLIO_CONFIG = {
  SUPABASE_URL: 'https://vclwovejomnbipydfsik.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_V-EHAHVeGg3QfLeolUtvbA_-9c2_b50',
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

/**
 * Headers for anonymous (visitor) requests.
 * Legacy anon keys are JWTs and are also sent as a Bearer token.
 * New "sb_publishable_..." keys are NOT JWTs, so they go in the `apikey` header only.
 */
window.getAnonHeaders = function (extra) {
  var key = (window.PORTFOLIO_CONFIG || {}).SUPABASE_ANON_KEY || '';
  var headers = { apikey: key };
  if (key.indexOf('eyJ') === 0) {
    headers.Authorization = 'Bearer ' + key;
  }
  if (extra) {
    Object.keys(extra).forEach(function (k) { headers[k] = extra[k]; });
  }
  return headers;
};
