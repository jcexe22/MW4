# MW4

Yardline HD multiplayer expansion built from the original supplied HTML. The game keeps Yardline’s maps, player movement, camera controls and audio. Original 3D equipment and animated first-person poses work with Three.js and a compatibility renderer. No account is needed for local matches.

## Play

Open the served game, choose a mode and arena, then press **Play**. Vote on one of three arenas in the seven-second lobby. A tied vote favours the first tied arena on the ballot. **Start now** skips the wait. After the result, the lobby opens again for twelve seconds with a new ballot. **Leave lobby** returns to the menu.

The player cards show names, levels and banners. Local matches label the bots and rotate one between matches. In local chat, entering a map name casts a vote. On the separate party server two connected players can exchange messages and votes. The static site does not provide public matchmaking or live chat with other visitors.

Go to **Loadouts** for your two weapon slots, operator, attachments, camouflage, equipment, perks and three streaks. Select a streak slot at the top of the editor before picking its replacement. The class list starts with five slots and expands to ten as you rank up.

If the HUD appears over an empty map, open **Esc → Fix blank screen → Resume**. This switches an active WebGL match to the compatibility renderer while keeping the score, timer and class. The game also tries to recover automatically when it loses its graphics context or detects repeated blank frames at a transition. To start directly in compatibility mode, open [the compatibility link](https://jcexe22.github.io/MW4/?safe=1). Opening the standard address enables WebGL again when available.

| Control | Action |
| --- | --- |
| WASD and mouse | Move and look |
| Left and right mouse | Fire and aim |
| Shift then C | Sprint into a slide |
| Space | Jump, hold for repeat jumps |
| 1, 2, Q or wheel | Switch between equipped slots |
| R and F | Reload and inspect |
| E | Swap the matching primary or secondary slot, refill a matching item, claim supplies or hold at a site |
| V | Knife |
| G and X | Lethal and tactical equipment |
| 3, 4 and 5 | Call selected rewards in threshold order |
| T | Use a bonus reward from a supply drop |
| Tab and Esc | Scoreboard and pause menu |

Search & Destroy is first to three rounds. Attackers hold E inside A or B. Defenders can disarm an active site. The clock pauses at zero while a site remains armed. A decisive elimination triggers a winning killcam using the last two seconds of recorded poses. A timer or objective win goes straight to the round result. The replay reconstructs the action locally and does not store video. During gameplay the defeated player’s name, level and banner appear at the bottom.

## Scorestreaks

Choose **three** rewards per class. Press the key shown next to a gold READY row. Unused charges survive a respawn. Your run resets on death. A new Search & Destroy round resets all charges. Support eliminations count towards the scoreboard only.

| Action | Points towards the current run |
| --- | ---: |
| Elimination | 100 |
| Headshot bonus | 25 |
| One shot from full health | 50 extra |
| Second, third or fourth elimination within three seconds of the last | 50, 75 or 100 extra |
| Assist | 40 |
| Sensor tag | 25 |
| Confirm or deny a tag | 75 or 25 |
| Capture a zone or hold one | 125 or 15 every three seconds |
| Capture or return a flag | 150 or 50 |
| Plant, disarm or secure a site | 100, 150 or 100 |

Personal score is separate from the team’s victory condition. An objective can earn you a reward even with zero eliminations.

| Reward | Points | Effect |
| --- | ---: | --- |
| UAV | 300 | Up to 30 seconds of team radar |
| Care Package | 400 | One supply crate, claimed with E |
| Counter-UAV | 500 | Up to 24 seconds of radar disruption |
| Sentry Gun | 600 | Destructible ground guard |
| Attack Helicopter | 700 | Up to 20 seconds of air support |
| Pave Low | 1000 | Armoured patrol for up to 26 seconds |
| Tactical Nuke | 2500 | Five-second victory countdown |

Air and ground support have health bars. Red marks enemy support and blue marks allied support. Arrows beside the timers point towards them. The last active UAV or Counter-UAV controls its team's radar effect. Care packages grant a charge on an existing key or a bonus on T. The status feed reports who called each reward and when it was destroyed.

Choose one of each pair. Marathon changes sprint transitions, while Bling unlocks a second primary attachment. Hardline lowers all three thresholds by 100 points, while Lightweight increases movement speed. Awareness reveals nearby movement and devices, while Resilience reduces area damage and disruption. Stars track mastery.

Infected, Gun Game, One in the Chamber, Prop Hunt and Parkour Trials disable perks, support and throwables. Use Team Deathmatch to try a full class. Each new life starts with one lethal and one tactical item.

## What is included

* Pier 09 and 19 additional layouts using the original industrial art kit. New layouts share scenery and use different obstacle and lane plans.
* 20 rule sets, including objective modes, arena sizes, individual play and solo trials. The selection screen gives the rules for each.
* 22 items, including a knife and 21 arcade profiles across seven categories. The 12 primary and nine secondary choices keep their original save IDs. Old classes with retired entries receive compatible replacements. The six ratings show accuracy, damage, range, fire rate, mobility and control on a scale of 1–100. Each item has an original mesh profile and handling values. The M4A1 and AK-47 have distinct stocks, handguards, sights, magazines and finishes. The three shotguns use different spread patterns and an expanding segmented reticle.
* The Loadouts screen shows class tabs, the equipped pair and a side preview. The HUD shows each slot, perk tier, equipment count and streak threshold. A spent reward can be earned again after respawning. The special modes with fixed equipment disable support.
* The WebGL and compatibility renderers use the same model definitions with articulated hands, reloads, inspect poses and throws. Six-pose images provide loadout previews and fallback artwork. Surface masks add roughness, wear and metal variation to six environment materials on supported devices.
* Six perks, seven scorestreaks, 10 lethal and 10 tactical choices, attachments, camos, sleeve colours, emblems and calling cards.
* Barracks, match history, medals, 100 career challenges and rotating daily and weekly goals. Original guest saves are read from the original browser storage key on the same origin. An offline file, a different domain or another browser may have separate storage. Server accounts keep a separate profile.

## Harbour graphics

The visual layer in [src/port.js](src/port.js) runs inside the bundled Three.js renderer. Static props, weather particles, impact marks, surface detail and occlusion are visual only. Collision boxes, map routes, match events and the simulation clock still come from the game. Distant player models use a lower-detail mesh derived from their own equipment. Close views retain each item's separate geometry.

The browser automatically selects a path.

* The regular WebGL 2 path uses a map-specific procedural sky and reflection probe. When float colour buffers are available, a half-float scene and a quarter-resolution highlight pass run before the separate HUD. At lower automatic render scales the scene draws directly to the screen.
* Higher tiers enable the extra hand shadow map. Native rendering is capped at 8,294,400 pixels. The actual resolution also depends on the viewport, device pixel ratio and frame times.
* The constrained WebGL path skips the HDR pass, window shafts and motion sampling. A device without BC1 support uses the existing wear texture. A missing freight file leaves the bays closed.
* The compatibility renderer keeps the same first-person poses with a lower-cost world renderer. It can take over if the WebGL context fails.

Run `node tests/graphics.cjs` with Playwright and Chromium for the fixed-camera regression. Set `CAPTURES` to choose the output folder and `CHROMIUM` to use a local browser. The test uses SwiftShader, a 960 × 540 viewport, the Auto setting and eight reported CPU cores and GiB of device memory. It reads pixels after each sampled frame to detect rendering failures. Its timing includes GPU synchronisation. Measure display FPS separately on real hardware.

### Rebuilding the two original art files

The generated files are checked in. These steps are optional for artists. Players need only a browser.

| File | Artwork | Stored bytes | Runtime format |
| --- | --- | ---: | --- |
| `assets/freight.glb.gz` | Original transport and cooling unit from `tools/freight.py` | 81,328 | 480,024-byte GLB with vertex colours, normals and indices |
| `assets/patina.ktx2` | Original surface relief from `tools/patina.py` | 175,176 | 512 × 512 linear BC1 texture with ten mip levels |

The transport has 4,948 and 1,224 triangles at the two detail levels. The cooling unit has 1,716 and 316. Each uses one shared PBR material. Blender 4.3.2 generated the meshes. The three texture channels contain stone relief, painted surface scratches and low-frequency basins. Basis Universal produced the source mip chain, then the offline packer converted it to BC1. The runtime reads this specific KTX2 layout.

Run the following from the repository root with Blender, Python (NumPy, SciPy, Pillow), Basis Universal and Node available. The offline packer uses `@h00w/basis-universal-transcoder` 2.1.0 and `ktx-parse` 2.0.0.

```sh
blender -b -P tools/freight.py
python tools/patina.py
basisu -ktx2 -uastc -uastc_level 0 -mipmap -linear -no_multithreading patina.png
node tools/pack-patina.mjs
node tools/build.mjs
node tools/build.mjs --check
```

The intermediate `patina.png` and root `patina.ktx2` are build products. Only the two files under `assets/` are needed on the website.

## Artwork and transfer sizes

The 21 active equipment sheets in [kits.json](kits.json) occupy 1,830,318 bytes in WebP and stream on demand. Their original 32-bit TGA masters occupy 227,598,714 bytes including transparency. The website never downloads the masters. Retired artwork remains in the repository for backwards reference. The active roster uses the pose IDs in the HTML.

The lobby uses an original generated sunset illustration. Surface masks are derived from the supplied Yardline HD industrial texture plates. The equipment pipeline builds meshes in src/wardrobe.js and uses the existing character rigs. No third-party weapon models are included.

## Hosting

The checked-in site uses relative URLs. A static host such as GitHub Pages can serve the game from the repository root. The offline build and static site support local bot play. They do not run a Node service.

For the optional online version, run `node server.mjs` with Node 24 or newer and open the server root. It defaults to loopback port 8080. Server options include PORT, HOST, YARD_DB, HTTPS and PUBLIC_ORIGIN. For a hosted instance, terminate TLS, set HTTPS=1 and PUBLIC_ORIGIN to the public origin, and forward event streams without buffering. Keep SQLite data outside the public directory. No database, account details or API keys belong in Git.

Friends uses exact game names. Two connected accounts can play opposite each other or join a team with bots. The host launches and simulates the match. The queue pairs two accounts looking for the same mode. Block and report are available in Friends. Reports are stored locally for operator review. This is a small, single-process playtest server with no email recovery, automatic moderation, host migration or competitive anti-cheat. A server must be running for online play.

## Build and test

The browser requires no package installation. The build concatenates the supplied engine, original game routines and the extension modules, and checks JavaScript syntax.

```sh
node tools/build.mjs
node tools/build.mjs --check
node tools/build.mjs ../Yardline-HD-MW4.html
```

With Playwright and Chromium available, run `node tests/browser.cjs`, `node tests/inputs.cjs` and `node tests/party.cjs`. To use a local browser executable set CHROMIUM. These checks use local HTTP servers and an in-memory test database. The browser suite exercises each rule set and scripted objectives. Run `ALL_PAIRS=1 node tests/browser.cjs` for a one-second startup, physics and pixel check of all 400 combinations. The input suite also runs a bot match to completion.

Run `node tests/lobby.cjs` to check the countdown, chat, map vote, bonuses, objective-only unlock, winning replay, automatic return and roster rotation. The party test uses two isolated accounts to exercise the server relay.

Run `node tests/support.cjs safe`, `node tests/support.cjs firefox` and `node tests/support.cjs webgl` for the deterministic perk, reward, input, migration and shootdown tests. Set CAPTURES to an output directory for screenshots. The tests instrument local copies of the game in browser memory.

Run `node tests/view.cjs safe images network webgl blank lost manual` to check the scene pixels before and after respawn, including a WebP outage, a blank frame buffer, a lost graphics context and a manual switch. With Playwright Firefox installed, `node tests/view.cjs firefox` checks Custom 04 with its two WebP sheets unavailable. The independent PNG previews and emergency sprites can be rebuilt with `sh tools/preview-atlas.sh` and ImageMagick.

The original art, embedded engine, fonts and licence text came from the supplied Yardline HD file. See [NOTICES.txt](NOTICES.txt). No commercial game assets or external model libraries were imported.


The optional art exporter takes the URL of the locally served game and an output folder. Run `node tools/render-kits.cjs http://127.0.0.1:8080/ ../art-src` with Playwright and WebGL 2 to render the sheets. Set GLOVE=1 to export the glove animation. With ImageMagick installed, `python3 tools/pack-kits.py ../art-src ../MW4-Equipment-Art.zip` exports the separate master archive and updates the manifest. These tools are only needed to regenerate the art.
