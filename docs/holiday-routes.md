# Holiday routes · NYC, Dec 2026 – Jan 2027

Researched Nov 30, 2026. Everything in the app's **🎄 Midtown · holiday** map and the Brooklyn holiday sidequests comes from this list (`data/holiday.js`).
Rewards in the app are **concept perks** — we have no partnership with any of these venues. Re-check dates before sending anyone out.

## In the app: Midtown core plans

| Core plan | When (2026–27) | Cost for two | Source |
|---|---|---|---|
| Skate under the Rockefeller tree | Rink Oct 10 – Mar 27; tree lit **Dec 2**, up through mid-Jan | from $22 each + skates | [rockefellercenter.com](https://www.rockefellercenter.com/magazine/arts-culture/everything-to-know-about-ice-skating-at-the-rink-at-rockefeller-center) · [tree](https://www.rockefellercenter.com/magazine/events/the-virtual-lighting-before-christmas/) |
| Free skate + Bryant Park Winter Village | Rink Oct 28 – Feb 28 (8am–midnight Nov 19 – Jan 3); Holiday Shops through **Jan 3** | free entry; rentals ~$19+ | [bryantpark.org](https://bryantpark.org/programs/pop-ups-with-ice-theatre-of-new-york) · [6sqft](https://www.6sqft.com/bryant-parks-winter-village-opens-for-the-2026-holiday-season/) |
| Fifth Ave windows + Saks light show | Saks windows + light show from **Nov 23** | free | [Time Out](https://www.timeout.com/newyork/news/saks-famous-fifth-avenue-holiday-light-show-is-officially-returning-next-monthheres-everything-to-know-102026) · [Haute Living](https://hauteliving.com/?p=802904) |
| Skate Wollman Rink, Central Park | Daily Oct 28 – Mar 16 | tickets online | [wollmanrinknyc.com](https://wollmanrinknyc.com/plan/) |
| Grand Central Holiday Train Show + Fair | Train Show Nov 13 – Feb; Holiday Fair Nov 9 – Dec 24 | free | [grandcentralterminal.com](https://www.grandcentralterminal.com/event/holidaytrainshow) |
| Union Square Holiday Market crawl | Nov 12 – Dec 24 (beer + wine this year) | free entry | [Time Out](https://www.timeout.com/newyork/news/the-union-square-holiday-market-officially-opens-today-111226) |

## In the app: Top of the Rock (Midtown) and the "All NYC" map

| Core plan | When (2026–27) | Tickets |
|---|---|---|
| Tree up close + Top of the Rock | Dec 3 – Jan 3, daily 8am–midnight; every holiday ticket includes up-close tree viewing | [official](https://www.rockefellercenter.com/holiday-top-of-the-rock) |
| Lightscape, Brooklyn Botanic Garden | Nov 20 – Jan 3, evenings, timed entry; value nights from $29 | [bbg.org/lightscape](https://www.bbg.org/lightscape) |
| NYBG Holiday Train Show (Bronx) | Nov 14 – Jan 10 | [nybg.org](https://www.nybg.org) |
| Dyker Heights lights walk | early Dec – first week of Jan; free | 11th–13th Ave, 83rd–86th St |
| Roebling Rink, Brooklyn Bridge Park | from Nov 14; first two sessions each day free | [roeblingrink.com](https://roeblingrink.com) · [I LOVE NY](https://www.iloveny.com/thebeat/post/ice-skating-season-at-roebling-rink-at-brooklyn-bridge-park-returns-november-14/) |

## In the app: sidequests (quest packs free for a limited time)

| Sidequest | When | Map |
|---|---|---|
| Columbus Circle market cocoa crawl | Dec 1 – 31 | Midtown |
| Window hunt: Saks → Bergdorf → Tiffany | evenings | Midtown |
| World's largest menorah lighting, Grand Army Plaza (5th & 59th) | nightly during Hanukkah, Dec 4 – 12 ([hebcal](https://www.hebcal.com/holidays/hanukkah-2026)) | Midtown |
| Bryant Park Holiday Shops gift swap | through Jan 3 | Midtown |
| Grand Central trains + whispering gallery | weekdays 10–7:30, weekends 10–6 | Midtown |
| Macy's windows + Holiday Square | Nov 12 – Jan 2 | Midtown |
| Grand Army Plaza menorah, Brooklyn (latkes) | nightly Dec 4 – 12 | All NYC |
| FAD holiday market at Empire Stores, DUMBO | daily Nov 30 – Dec 20 | All NYC |
| Brooklyn Flea DUMBO holiday edition | Sat–Sun through December | All NYC |
| Dyker Heights best-house vote | evenings | All NYC |
| Williamsburg Winter Village | Fri–Sun in Dec · **2026 dates TBC** (2025 ~$12 entry) | North Brooklyn |
| Rooftop rink at Westlight | **2026 dates TBC** | North Brooklyn |
| Greenpointers Holiday Market | Sun Dec 6, Greenpoint Loft | North Brooklyn |

## How the money works in the pilot

- **Quest packs are free for a limited time.** Every sidequest shows ~~$5~~ FREE.
- **Events with official tickets** (Rockefeller rink, Top of the Rock, Wollman, Lightscape, NYBG, Roebling, Williamsburg Winter Village) show "Get tickets": it opens the official page with `?utm_source=datequest`. When the user taps "I bought tickets", the app shows a **free-cookie code** (`CK-…`). The Date Quest team hands out the cookie in person — there is no venue partnership.
- **Rewards for finishing a quest pack** are also provided by the team during the pilot.
- To see who claimed cookies: Supabase → Table Editor → `messages`, filter `kind = bonus` (and `kind = ticket_click` for link taps).

## Still not in the app

- Holiday pop-up bars (Miracle, Sippin' Santa, Rolf's) — 2026 locations to confirm
- Rockefeller Holiday Chalets (Nov 6 – Jan 2, closed Dec 1–2) — pricey, from ~$50
- Rockefeller tree lighting night (Dec 2) — broadcast; the ceremony itself isn't open to the public

## How to add a route

1. Add the core to `HOLIDAY_CORES` or the sidequest to `HOLIDAY_ADDONS` in `data/holiday.js` (x/y = position on the Midtown map; 59th St ≈ y 74, 50th ≈ 122, 42nd ≈ 168, 34th ≈ 210; 6th Ave ≈ x 165, 5th ≈ 225, Park ≈ 262).
2. Add its 3 quest cards to `HOLIDAY_PACKS` (same id).
3. Commit — the site redeploys in about a minute.
