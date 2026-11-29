# Date Quest

**The best person, the best plan.** Date Quest matches you with someone who'd enjoy the same kind of outing, then builds a short first-date plan for the two of you inside the area you drew and the time window you share.

Cornell Tech Product Studio prototype. Mobile web app: Next.js + Supabase.

## What works

| Step | Screen | What's real |
|---|---|---|
| Sign in | `/login` | Google sign-in via Supabase Auth (creates the account) |
| Onboarding 1 | `/onboarding/interests` | Pick 3–5 interests, saved to `profiles` |
| Onboarding 2 | `/onboarding/when` | **Draw your range on the map**, pick days + hours, private pay style |
| Set a date | `/home` | Your date vibe, upcoming dates |
| Matching | `/match` | Rule-based matching over pre-made profiles **and other real users**: shared interests, overlapping window, drawn area, pay-style fit. Picks the best core experience for both of you. |
| Plan | `/plan/[id]` | Core ticket + optional add-ons near it. Both people's add-ons sync live. |
| Chat + book | `/chat/[id]` | "I'm treating" / "Let's split" invite → the other person accepts → plan is booked. Live between two phones. |
| On a date / Me | `/on-a-date`, `/me` | Light placeholders (quests locked, profile, sign out) |

Pre-made profiles (Maya and others) answer on their own, so a single person can record the whole flow.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Without Supabase keys it runs in **demo mode**: data is saved in the browser and "Continue with Google" signs you in as Alex. Good for recording; two tabs in the same browser stay in sync.

## Connect Supabase (real Google login + sync between phones)

1. supabase.com → New project. Copy **Project URL** and **anon key** (Project Settings → API) into `.env.local` (see `.env.example`).
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Google sign-in:
   - Google Cloud Console → APIs & Services → Credentials → Create OAuth client ID → Web application.
   - Authorized redirect URI: `https://<your-project>.supabase.co/auth/v1/callback`
   - Paste the client ID + secret into Supabase → Authentication → Providers → Google.
   - Supabase → Authentication → URL Configuration: add `http://localhost:3000` and your Vercel URL.
4. Deploy: import the repo on vercel.com, add the two env vars, deploy.

## Edit content (no code)

Everything people see in a plan lives in **`data/catalog.js`**:
- `CORES`: bookable experiences (name, venue, price for two, perks, hours, map position)
- `ADDONS`: optional stops after the core
- `SEED_PROFILES`: pre-made people to match with
- `INTEREST_GROUPS`: the interest chips

Venue names are fictional placeholders and perks are concept perks, not real partnerships. Map positions use the stylized map's coordinates (x 0–358, y 28–234).

## Data model

Three tables (`supabase/schema.sql`): `profiles`, `plans`, `messages`. Static content stays in `data/catalog.js`.
