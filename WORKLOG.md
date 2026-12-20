# SUMMARY

**Live portfolio:** https://gg20112004.github.io

**Repos (all public):**
- 40 Ghosts: https://github.com/GG20112004/40-ghosts
- Flappy Bird Remake: https://github.com/GG20112004/flappy-bird-remake (the game is also playable at https://gg20112004.github.io/play/flappy-bird/)
- Stylised Sword: https://github.com/GG20112004/stylised-sword
- RoadWatch (unchanged, private): https://github.com/GG20112004/RoadWatch-final
- Portfolio site: https://github.com/GG20112004/GG20112004.github.io

**Skipped and why:**
- **RoadWatch README not replaced.** The downloaded one is an unfilled template, and it names MediaPipe/LSTM, which isn't your stack. The README already in the repo is detailed and correct.
- **Sword .blend not pushed.** It has the course's rock models, textures and reference image packed inside, and those aren't yours to share. The repo has the README and your renders only.
- **Some 40 Ghosts files not pushed:** Epic's audio code, Pixabay sounds, Megascans cliff collision meshes (also too big), the main level, and anything inside Epic/Fab content.
- **Flappy Bird sound effects (Pixabay)** are not in the repo. They are still inside the playable web build.
- **RoadWatch "View code" button is hidden** because the repo is private. Visitors would get a 404.

**Final check (done on the live site):** all 4 videos play, all 19 screenshots load, the lightbox works, every visible "View code" link opens, and "Play in browser" loads the game. Checked at desktop and phone width.

**Things you need to do yourself:**
1. **Fill in the README placeholders.** Replace `ADD_YOUTUBE_LINK_HERE` (40 Ghosts, Flappy Bird) and `ADD_RENDER_IMAGE_HERE` (Sword) with real links. You can edit them right on GitHub (open README.md, then click the pencil icon).
2. **RoadWatch:** to show its "View code" button, first make RoadWatch-final public (on GitHub, go to Settings, then Danger Zone, then Change visibility). Then in this repo's `index.html`, find the RoadWatch "View code" line and delete the word `hidden`. If you want the new README there too, finish the template first, then upload it.
3. **Optional:** you can log the GitHub CLI in properly by running `gh auth login` once. For this job I used your saved Git login.
4. **Optional:** you can delete the working folder `C:\Users\Shree Gowri\Documents\PortfolioBuild` (about 2 GB, mostly a copy of the Unity project). Everything in it is already on GitHub.
5. **Note:** the bullet "0.93 F1 on fight detection" on the site comes from your notes. The RoadWatch README says no detector meets the ≥90% precision, recall *and* F1 target. Both can be true, but make sure you can explain it in an interview.


---

# Work log (21 Dec 2026)

## Setup
- `gh` was not logged in. `gh auth login` needs you in a browser, so I didn't run it. Your saved Git login for GitHub (user GG20112004, already stored in Windows Credential Manager) was used for this session only, through an environment variable. Nothing new was saved.
- Working copies live in `C:\Users\Shree Gowri\Documents\PortfolioBuild\`. The session's own temp folder path was too long for Git on Windows. Your original project folders were only read, never changed.

## Part 1: READMEs
Found 4 README files in Downloads, all dated 21 Dec 2026 01:00:
- `40Ghosts_README.md` → 40-ghosts (used word for word)
- `FlappyBird_README.md` → flappy-bird-remake (used word for word)
- `SwordInTheStone_README.md` → stylised-sword (used word for word)
- `RoadWatch_README.md` → **NOT committed** (see Part 2D)
- No portfolio README was in Downloads, so I wrote a short one myself.
- Note: the READMEs still contain placeholders you meant to fill in, like `ADD_YOUTUBE_LINK_HERE` and `ADD_RENDER_IMAGE_HERE`. I kept them word for word as asked.

## Part 2A: 40 Ghosts → 40-ghosts
Pushed:
- `ElectricDreamsEnv.uproject`
- `Config/`. The Android File Server `SecurityToken` in `DefaultEngine.ini` was blanked in the copy, just to be safe.
- `Source/`: your `Health/HealthComponent` plus the module boilerplate (Build.cs, Target.cs, module .cpp/.h), which is needed to compile.
- `Content/HoldTheCastle/Blueprints`, `Maps` (L_Title), `Materials`, `UI`: your game mode, character, enemy, ghost orb, spawner, sanctuary, minimap, torches, HUD/title/end-screen widgets.
- Your existing `.gitignore` (standard UE: Binaries, Intermediate, Saved, DerivedDataCache, .vs, *.sln and more).

Left out, and why:
- `Source/ElectricDreamsSample/Audio/` (EDSMixManagerSubsystem, EDSAudioSettings): marked "Copyright Epic Games", Electric Dreams sample code.
- `Content/HoldTheCastle/Audio/` (SFX_*): sound effects from Pixabay, which is third-party.
- `Content/HoldTheCastle/Meshes/SM_HTC_*Cliff*_Col`: collision copies of Megascans cliffs. They're third-party and 137–193 MB each, over the 95 MB limit.
- `Content/HoldTheCastle/Backup/`: a backup copy.
- The main gameplay level and `Content/Audio/Metasounds`, `Content/Whisper` and the rest: these are inside Epic's / Fab / Megascans content, or I couldn't clearly tell whether they're yours, so I left them out.
- So the repo shows your code and Blueprints, but it won't open as a full playable level by itself.

## Part 2B: Flappy Bird → flappy-bird-remake
- `C:\Users\Shree Gowri\FlappyBird` doesn't exist. I used `My project (4)` after confirming it's Flappy Bird (BirdScript, PipeSpawnScript, ShieldController, bird/pipe/shield/star sprites).
- Pushed Assets/, Packages/, ProjectSettings/ (+ .meta), with a standard Unity .gitignore.
- Left out `Assets/Audio/CartoonJump.mp3` and `AlexaCollect.mp3` (Pixabay, third-party). I added `Assets/Audio/README.txt` explaining this.
- WebGL: Unity 6000.4.0f1 with WebGL Build Support was already installed, so nothing new was installed. I built from a copy of the project (`Documents\PortfolioBuild\fbsrc`) so your original stayed untouched. The build succeeded and the game runs in the browser. The build includes the two Pixabay sound effects inside the game, which their license allows. It's in the portfolio at `play/flappy-bird/`, and I added a "Play in browser" button. I changed the player page's title from "My project (4)" to "Flappy Bird Remake" and made it fit narrow screens. Files are uncompressed: the biggest is the 49 MB .wasm.

## Part 2C: Stylised Sword → stylised-sword
- Final file: `SwordInTheStone/sword13.blend` (11.7 MB, Blender 5.1). The "Sword" folder only has a screenshot.
- **The .blend was NOT pushed.** Opened headless in Blender, it turns out to contain packed third-party content from the course: 4 rock meshes plus their textures (`starterKit/Rocks`), and a packed sword reference image. It also needs course-download textures (`leatherCord.jpg`, `scratches.jpg`, `runes.jpg`, `rune_solo.jpg`) and an HDRI (`NarrowPath_Blur.hdr`). None of those are yours to redistribute.
- I pushed only the README and your renders instead: `renders/sword-render.png` and `renders/sword-only-screenshot.png`.

## Part 2D: RoadWatch-final
- The repo is **PRIVATE**. I didn't change its visibility.
- **README not replaced.** The downloaded `RoadWatch_README.md` is an unfilled template, full of lines like "[Write what YOU built…]". It also lists MediaPipe and an LSTM, which don't match your stated stack (YOLOv8, ByteTrack, R(2+1)D-18). The repo already has a detailed, accurate README (14 KB). Overwriting it would make the repo worse, so nothing in this repo was touched.

## Part 3: Portfolio site
- Plain HTML/CSS/JS: `index.html`, `style.css`, `script.js` (lightbox).
- Videos copied as-is (all H.264 with fast-start). The 135 MB `40-ghosts-gameplay.mp4` was not copied. `sword-showcase.mp4` is 53.7 MB: GitHub warns above 50 MB but accepts it.
- All PNG screenshots were converted to WebP at quality 90 with Pillow. No resizing, cropping or editing.
- Sword main image: you sent this image mid-task. It's used as the sword video poster and the first gallery image (`assets/sword/sword-main.webp`). It was already WebP, so I copied it as-is. It replaces the older, smaller `sword-final-render` screenshot.
- RoadWatch "View code" button is hidden, because the repo is private (a dead link for visitors). See "To do" in the summary.
- About section: added years you gave mid-task: Head Designer 2025–2026, Marketing Head AR/VR Hub 2024–2026.
- Pushed to GG20112004.github.io. Pages was already turned on automatically from main, root (`.nojekyll` added), and the build status is "built".

## Part 4: Live check
- Desktop: 4/4 videos load metadata (79s, 61s, 83s, 20s), 4/4 posters return 200, 19/19 screenshots load, the lightbox opens and closes.
- Logged-out check: 40-ghosts, flappy-bird-remake and stylised-sword return 200. RoadWatch-final returns 404 (private), so its button stays hidden.
- Mobile (375px): no horizontal scroll, gallery in 2 columns, the game page loads full-screen. The game is made for landscape, so it's easiest to play with the phone turned sideways.
