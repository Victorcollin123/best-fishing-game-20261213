# The Gilded Creel

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Victorcollin123/best-fishing-game-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Victorcollin123/best-fishing-game-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

A complete fishing game for the [make.fun best fishing game bounty](https://make.fun/bounty/best-fishing-game-20261213-1200): **36 species, 6 waters, 6 rods, 5 baits, 6 weathers, 6 daily quests, 4 modes and a season board of five rivals**. Every play frame shows the water, the boat, the rod and line, the fish on the end of it, the catch log, the species collection and what the day was worth.

## How to play

Open `game/index.html` in a desktop browser (or run `node serve.ts` and visit http://localhost:8080). No network request is made: every file the game loads lives under `game/`.

- **Cast:** hold **SPACE** or the mouse to charge, release to throw. Farther casts reach deeper water.
- **Strike:** when the bobber dips and **BITE!** flashes, press SPACE or click — fast.
- **Reel:** hold to reel, release to give line. Keep the tension needle in the green; red-line it and the line snaps.
- **Shop:** **B** — six rods and five baits that raise your luck. **S** sells the creel. **J** opens the species journal.
- **Travel:** keys **1–6** move between waters as your earnings unlock them. **P** help, **Shift+M** mute.
- **Modes:** Seven-Day Season, Daily Seed, Endless Creel, Trophy Hour.

## What is in the game

- **36 species** from Glass Minnow to Cinder Leviathan across common/fine/rare/epic/legendary, each with its own water, weight range, price and fight strength — every catch counted, weighed, valued and logged.
- **6 waters** — Willowmere Pond, Gullharbour Bay, Frostfall Tarn, Sirocco Oasis, Cinder Caldera and the Starless Deep — each with its own sky, palette and fish, unlocked as the season earns.
- **A tackle shop and a day ledger** — rods, bait, a creel you sell, daily quests that pay coins, and a season summary that shows what the days were worth.
- **Weather that matters** — soft rain speeds the bite, mist and starlight favour rare fish, golden hour does a bit of both.
- **A season board** — five named rivals fish the same season; the collection grid fills species by species.
- Synthesized WebAudio sound — cast, splash, bite, reel, catch fanfares by rarity. No audio files.

## Layout

- `game/index.html` — the page, a canvas and one module script.
- `game/src/` — `config` (species/waters/rods/baits/weather/quests/modes), `rng` (seeded runs), `world` (casting, bites, the tension fight, shop, quests, days), `render` (dense frames: HUD, waters/tackle/quests panel, catch log, collection, board, shop, journal, ledger), `audio`, `shots` (staged screenshot scenes), `main` (loop + input).
- `screenshots/` — four real renders: title, a Tide Runner on the line, the tackle shop, the season ledger.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).


V2 polish: bite-forecast weather chips, next-water unlock progress, sonar shoal readout, rarity tally, creel contents in the shop, lighthouse/buoys/lily pads in the scene, and a rarity-haul ledger.
