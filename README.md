# Mohamed Nazeh — Data Analyst & Machine Learning Portfolio

A modern, responsive, English-language personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** — zero front-end frameworks.

---

## Project Structure

```text
Mohamed_Nazeh/
├── index.html                              # Main portfolio (sections + project modal)
├── admin.html                              # Admin moderation dashboard for testimonials
├── README.md                               # Setup & deployment documentation
├── assets/
│   ├── certificates/                       # Put certificate images here
│   └── icons/
│       └── favicon.svg                     # Custom MN monogram favicon
├── css/
│   ├── style.css                           # Design tokens, Dark/Light palettes, components
│   ├── animations.css                      # Keyframes, reveals, reduced-motion support
│   └── responsive.css                      # Mobile-first breakpoints (tablet, mobile, small)
├── js/
│   ├── main.js                             # Sticky navbar, scroll progress, drawer, contact helpers
│   ├── theme.js                            # Dark / Light mode toggle + localStorage
│   ├── language.js                         # English text strings applied to the page
│   ├── animations.js                       # Hero network canvas, IntersectionObserver, tilt/glow
│   ├── projects.js                         # Featured projects data, SVG visuals & details modal
│   ├── certifications.js                   # Certificates list + cards + image lightbox
│   ├── testimonials.js                     # Validation, submission, public approved display
│   ├── admin.js                            # Authenticated admin moderation actions
│   └── supabase-config.js                  # Public Supabase URL & anon key configuration
└── supabase/
    ├── schema.sql                          # PostgreSQL table, strict RLS policies & public view
    └── functions/
        └── notify-testimonial/
            └── index.ts                    # Resend email notification Edge Function
```

---

## Adding Your Project GitHub Links

Open [`js/projects.js`](js/projects.js) and set `githubUrl` on any of the three projects:

```js
githubUrl: 'https://github.com/your-username/your-repo'
```

When `githubUrl` is set, the **GitHub** button automatically appears on both the project card and the project details modal. Leave it as `''` until a repository URL is ready.

---

## Adding Certificates

1. Copy the certificate image (JPG/PNG, landscape, ideally 1600 x 1131 px) into `assets/certificates/`.
   Optionally put the original PDF in `assets/certificates/pdf/`.
2. Open [`js/certifications.js`](js/certifications.js) and add an object at the **end** of the `CERTIFICATES` list:

```js
{
  title: 'Certificate Name',
  issuer: 'Issuing Organization',
  date: 'Jan 2027',
  image: 'assets/certificates/your-image.jpg',
  pdf: 'assets/certificates/pdf/your-file.pdf', // optional
  url: '' // optional verification link
}
```

The **last** certificate in the list is shown **first** on the website. Click a card to view the full image.

---

## Configuring the Dynamic Testimonials Backend (Supabase + Resend)

The testimonials system is built with strict security:
- **No secret keys** (`service_role` or `RESEND_API_KEY`) ever appear in front-end JavaScript.
- Visitors can **only** insert rows with `status = 'pending'` (enforced by database Row Level Security).
- Public visitors read from the `public_testimonials` view, which exposes **only** `approved` testimonials and **never** leaks visitor email addresses or `pending`/`rejected` submissions.
- Only an authenticated Supabase user matching `mohamednazehelkholy@gmail.com` can read all submissions, approve, reject, or delete them in `admin.html`.

### Step 1: Create a Supabase Project & Run the Schema
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard.
3. Paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and run it.

### Step 2: Create Your Admin Account
1. Go to **Authentication → Users** in your Supabase Dashboard.
2. Click **Add User → Create New User**.
3. Enter `mohamednazehelkholy@gmail.com` and a strong password.
   *(Note: The RLS policies in `schema.sql` restrict moderation strictly to this email address.)*

### Step 3: Deploy the Email Notification Edge Function (Resend)
1. Create an API key at [resend.com](https://resend.com).
2. Install the [Supabase CLI](https://supabase.com/docs/guides/cli) and link your project:
   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   ```
3. Store your Resend API key securely as a Supabase Edge Function secret:
   ```bash
   supabase secrets set RESEND_API_KEY=re_xxxxxxxxxxxxx
   ```
   *(Optional: once you verify a custom sending domain in Resend, also set `RESEND_FROM_EMAIL="Portfolio <notifications@yourdomain.com>"`.)*
4. Deploy the function:
   ```bash
   supabase functions deploy notify-testimonial --no-verify-jwt
   ```

### Step 4: Connect Front-End Public Credentials
Open [`js/supabase-config.js`](js/supabase-config.js) and replace the placeholders with your **Project URL** and **anon public key** (found in **Project Settings → API**):

```js
window.PORTFOLIO_CONFIG = {
  SUPABASE_URL: 'https://your-project-ref.supabase.co',
  SUPABASE_ANON_KEY: 'your-public-anon-key',
  NOTIFY_FUNCTION_NAME: 'notify-testimonial',
  ADMIN_EMAIL: 'mohamednazehelkholy@gmail.com'
};
```

---

## Local Preview

Serve the folder using any static HTTP server (or open `index.html` directly):

```bash
npx serve .
# or with Python:
python -m http.server 8080
```
