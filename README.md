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

## Where things live

| Piece | Where | What it does |
|---|---|---|
| Code | GitHub `xuxx21/Date-quest` | Source of truth. Every push to `main` redeploys the site. |
| Website | Vercel (once connected) | Hosts the app at a public URL you open on a phone. |
| Database + login | Supabase project `date-quest` | Accounts (Google sign-in), profiles, plans, chat, live sync. |
| Google sign-in | Google Cloud, project `decent-being-404801` | The "Continue with Google" client. |

## Run it on your computer

```bash
npm install
npm run dev        # open http://localhost:3000
```

It connects to the real Supabase project out of the box (public config is in `.env`).
To record without Google sign-in, create `.env.local` with `NEXT_PUBLIC_DEMO=1`: data stays in the browser and you sign in as "Alex".

## Making changes

- **Content only** (venues, perks, profiles, interest tags): edit `data/venues.js` (places) or `data/catalog.js` (tags, people) right on github.com (pencil icon → Commit). The site redeploys in about a minute.
- **Screens / styles**: change files in `app/` (one folder per screen) and `app/globals.css`, test with `npm run dev`, then push.
- **Bigger changes**: work on a branch and open a pull request. Vercel gives every branch its own preview link, so the team can check it on a phone before merging to `main`.

## Edit content (no code)

Everything people see in a plan lives in **`data/catalog.js`**:
- `CORES`: real experiences from `data/venues.js` + `data/holiday.js` (name, venue, price for two, hours, map position)
- `ADDONS`: optional stops after the core
- `SEED_PROFILES`: pre-made people to match with
- `INTEREST_GROUPS`: the interest chips

Venues are real places (`data/venues.js`, sources in `docs/real-venues.md`; holiday ones in `data/holiday.js`). Prices are what you pay at the venue — no partnerships yet. Rewards are handed out by the Date Quest team. **All NYC** includes every place from the North Brooklyn and Midtown maps too. Map positions use the stylized map's coordinates (x 0–358, y 28–234).

## Testing with people who already know each other

Me → **Share invite link** gives a link like `/pair/<your id>`. Whoever opens it — new or already signed up — gets their account **linked to yours** (couple / friend mode). After that, either of you taps **Plan a date** on Home as often as you like; each time it picks a plan you two haven't done yet, with no random matching. Unlink from Me. Both people need overlapping free days/hours on the same map.

## Holiday routes

In *Where & when*, pick **🎄 Midtown** (Rockefeller rink + tree, Top of the Rock, Bryant Park, Fifth Ave windows, Wollman, Grand Central, Union Square) or **🎄 All NYC** (Lightscape, NYBG train show, Dyker Heights, Roebling Rink). North Brooklyn also has holiday sidequests. Quest packs are free for a limited time; events with official tickets link out and give a free cookie (handed out by the team). Content lives in `data/holiday.js`; dates and sources are in [`docs/holiday-routes.md`](docs/holiday-routes.md).

## After Date

In On a Date, start a booked date, then tap **End date**. Saving the private check-in opens the **After a date** tab. Completed dates offer Chat and Journal. Remove hides that conversation from your list and stops new messages in that conversation for both participants. In demo mode changes stay in this browser. Pre-made profiles do not submit their own check-ins or post-date messages.

Before deploying this feature with Supabase, apply `supabase/after-date.sql` in the team's project after the base schema. It adds private feedback and conversation-removal data, and restricts new messages in removed conversations. The journal shows a mutual yes to the participants when both opt in.


## Data model

Three tables (`supabase/schema.sql`): `profiles`, `plans`, `messages`. Static content stays in `data/catalog.js`.

## User journey → code map

![User journey](docs/user-journey.png)

Every screen with its URL path and the file to edit.

## Route library

Every main date, sidequest and quest card in the app comes from three files:

| File | What's in it |
| --- | --- |
| `data/holiday.js` | Real NYC winter events (Midtown, All NYC, some North Brooklyn): dates, prices, ticket links, rewards |
| `data/venues.js` | Real year-round places for all three maps (sources in `docs/real-venues.md`) |
| `data/catalog.js` | Interest tags, regions, demo people; old placeholder venues kept only for past plans |
| `data/quests.js` | The 3 quest cards (secret / pick / dare) for each sidequest |
| `data/levels.js` | Quest levels: Easy (venue pack), Warm (deeper questions), Close (adds an “only if you both want to” card). Each person picks in secret; the lower pick is played. Close opens on a second date or for a linked couple. |

**See everything in one table:** [`docs/route-library.csv`](docs/route-library.csv). GitHub shows it as a searchable table. It's generated from the files above, so don't edit it by hand.

**Suggest a change (no code):** mark it in the team's shared route sheet: https://claude.ai/artifact/WUvMMmvnrWwZ4yCQv8qzL4
Set *Your call* to Edit / Remove / New and write `your name: what to change` under *Suggestion*. New routes go at the bottom with the official link and dates.

**Make the change (code):**
1. Edit the entry in `data/holiday.js` (or `catalog.js` / `quests.js`). Copy an existing entry as a template; `region` decides which map it shows on, `tags` must use the interest ids from `catalog.js`.
2. Run `npm run routes` to refresh `docs/route-library.csv`.
3. Commit both files. Vercel redeploys automatically.

## Launch: waitlist + pilot (Dec 2026)

- **Public sign-ups** (QR at Maker Day → `/?src=makerday4`) finish onboarding and land on `/waitlist`: "matching isn't open yet, we'll email you after Dec 8". Each sign-up is a row in the `waitlist` table with their Google email and where they came from (`source`).
- **Pilot testers** type an invite code on the waitlist screen and get the full app now. If a pilot tester sends their partner the "link accounts" invite, the partner is let in automatically. Codes live in `invite_codes` (Table Editor) — set `active = false` to turn one off.
- Public users are never matched with the demo profiles (Maya etc.); only pilot testers and demo mode see them.
- Dates run over Cornell winter break, **Dec 20 – Jan 24**.

Team SQL (Supabase → SQL Editor):

```sql
-- who to email
select email, name, region, source, created_at from waitlist where notified_at is null order by created_at;
-- mark them emailed
update waitlist set notified_at = now() where notified_at is null;
-- open matching for everyone
update app_settings set value = 'true' where key = 'matching_open';
-- sign-ups by source
select source, count(*) from waitlist group by source;
```
