// Supabase Edge Function: notify-testimonial
// Sends an email notification via Resend when a new testimonial is submitted.
// Required Supabase Secret: RESEND_API_KEY
// Optional Supabase Secret: RESEND_FROM_EMAIL (defaults to onboarding@resend.dev)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  if (!resendApiKey) {
    return new Response(
      JSON.stringify({ error: 'RESEND_API_KEY secret is not configured in Edge Function.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  }

  try {
    const body = await req.json();
    const fullName = String(body.full_name || '').trim();
    const visitorEmail = String(body.email || '').trim();
    const message = String(body.message || '').trim();
    const adminUrl = String(body.admin_url || '').trim();

    if (fullName.length < 2 || !visitorEmail.includes('@') || message.length < 10) {
      return new Response(JSON.stringify({ error: 'Invalid testimonial payload.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'Portfolio Notifications <onboarding@resend.dev>';
    const toEmail = 'mohamednazehelkholy@gmail.com';
    const moderationLink = adminUrl || 'https://your-portfolio-domain.com/admin.html';

    const htmlBody = `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0D1C42; color: #F4F7FB; border-radius: 14px;">
        <h2 style="margin-top: 0; color: #AACDDC;">New Portfolio Testimonial (Pending Review)</h2>
        <p style="color: #C5D3E8;">Someone submitted feedback on your portfolio website.</p>
        <div style="background: #010736; padding: 16px; border-radius: 10px; border: 1px solid rgba(170,205,220,0.2); margin: 16px 0;">
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(fullName)}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(visitorEmail)}</p>
          <p style="margin: 0;"><strong>Feedback:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
        </div>
        <a href="${escapeHtml(moderationLink)}" style="display: inline-block; padding: 12px 20px; background: #22396F; color: #FFFFFF; text-decoration: none; border-radius: 999px; font-weight: 600;">
          Open Moderation Dashboard
        </a>
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: visitorEmail,
        subject: `New Testimonial from ${fullName} (Pending Approval)`,
        html: htmlBody,
      }),
    });

    const resendData = await resendRes.json();
    if (!resendRes.ok) {
      return new Response(JSON.stringify({ error: 'Email provider rejected request', details: resendData }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ sent: true, id: resendData.id }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Unexpected server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
