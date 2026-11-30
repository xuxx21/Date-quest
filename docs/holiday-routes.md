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

## In the app: sidequests (quest pack $5 for two, event itself free unless noted)

| Sidequest | When | Note |
|---|---|---|
| Columbus Circle market cocoa crawl | Dec 1 – 31 | [Secret NYC 2026 calendar](https://secretnyc.co/?p=416029) |
| Window hunt: Saks → Bergdorf → Tiffany | evenings | Bergdorf at 58th & Fifth, Tiffany at 57th |
| Bryant Park Holiday Shops gift swap | through Jan 3 | 180+ kiosks |
| Grand Central trains + whispering gallery | Train Show weekdays 10–7:30, weekends 10–6 | whispering gallery is outside the Oyster Bar |
| Macy's windows + Holiday Square | Nov 12 – Jan 2 | [Secret NYC](https://secretnyc.co/?p=416029) |
| **Brooklyn:** Williamsburg Winter Village | Fri–Sun in December · **2026 dates TBC** (2025: Dec 5–28, ~$12 entry) | Bk Backyard, 151 Banker St |
| **Brooklyn:** Rooftop rink at Westlight (The William Vale) | **2026 dates TBC** | |
| **Brooklyn:** Greenpointers Holiday Market | **Sun Dec 6**, Greenpoint Loft, 67 West St | [Secret NYC](https://secretnyc.co/?p=416029) |

## Not in the app yet (good for a second route set)

- **Lightscape**, Brooklyn Botanic Garden — Nov 20, 2026 – Jan 3, 2027, evening timed tickets ([bbg.org](https://www.bbg.org/lightscape))
- **NYBG Holiday Train Show** (Bronx) — Nov 14, 2026 – Jan 10, 2027; Holiday Train Nights on select evenings ([nybg.org](https://nybg.org))
- **Dyker Heights lights** (11th–13th Ave, 83rd–86th St) — free, usually through the first week of January
- **Top of the Rock** — every ticket Dec 3 – Jan 2 includes a Tree Viewing Experience
- **Rockefeller Holiday Chalets** — Nov 6 – Jan 2 (closed Dec 1–2)
- **Roebling Rink**, Brooklyn Bridge Park — opens Nov 24
- **Hanukkah menorah lightings** at Grand Army Plaza (Manhattan, 5th Ave & 59th; and Brooklyn) — nightly during Hanukkah
- **Holiday pop-up bars** (Miracle, Sippin' Santa, Rolf's) — 2026 locations to confirm
- Rockefeller tree lighting night (Dec 2) is broadcast; the ceremony itself isn't open to the public, so avoid planning dates around it

## How to add a route

1. Add the core to `HOLIDAY_CORES` or the sidequest to `HOLIDAY_ADDONS` in `data/holiday.js` (x/y = position on the Midtown map; 59th St ≈ y 74, 50th ≈ 122, 42nd ≈ 168, 34th ≈ 210; 6th Ave ≈ x 165, 5th ≈ 225, Park ≈ 262).
2. Add its 3 quest cards to `HOLIDAY_PACKS` (same id).
3. Commit — the site redeploys in about a minute.
