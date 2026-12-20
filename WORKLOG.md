# SUMMARY (updated 21 Dec 2026, fix-up round)

**Live portfolio:** https://gg20112004.github.io

**Repos (all public now):**
- 40 Ghosts: https://github.com/GG20112004/40-ghosts
- Flappy Bird Remake: https://github.com/GG20112004/flappy-bird-remake (playable at https://gg20112004.github.io/play/flappy-bird/)
- Stylised Sword: https://github.com/GG20112004/stylised-sword
- RoadWatch: https://github.com/GG20112004/RoadWatch-final
- Portfolio site: https://github.com/GG20112004/GG20112004.github.io

**What changed in the fix-up round:**
- **RoadWatch:** scanned for secrets and found none to rotate (details below). README.md replaced word for word with your accurate one, which had no placeholders. The "View code" button on the site is now visible and opens.
- **Sounds:** flappy-bird-remake now has `CartoonJump.mp3` and `AlexaCollect.mp3` (+ .meta). 40-ghosts now has `SFX_Scream` (Pixabay) and `SFX_GhostBreathLoop` (made for the project). Both repos have a CREDITS.md.
- **Sword:** pushed your original `sword13.blend` (unchanged, 11.7 MB) plus the 4 textures and the HDRI it links to, at the same paths, so it opens complete. CREDITS.md names the course as the source of the rocks, textures, HDRI and reference image.
- **Sword wording:** the site and README now say "Recreated a stylised sword in Blender, inspired by other artists' designs". The README also has the line "This is a practice recreation inspired by other artists' work, not an original design."
- **README placeholders:** deleted the `ADD_YOUTUBE_LINK_HERE` lines (40-ghosts, flappy-bird-remake). `ADD_RENDER_IMAGE_HERE` now points to `renders/sword-render.png` in the sword repo.

**Still left out, and why:**
- **40 Ghosts wind, footstep and gunshot sounds:** your notes show these are copies of Epic's Electric Dreams and First Person template sounds, not Pixabay or your own. Epic content stays out, so they aren't pushed.
- **Other Epic, Electric Dreams and Megascans content** (environment, main level, cliff meshes) is still out of 40-ghosts, as you asked.

**Final check (live site, after this round):** every button, video and screenshot works on desktop and phone width, and every repo link opens logged out. Details are in "Fix-up round: live check" below.

**Things you need to do yourself:**
1. **Nothing to rotate for RoadWatch.** No real secrets were found.
2. **Check the Pixabay author names in the two CREDITS.md files.** I read them from Pixabay's download file names (`dragon-studio-...`, `alexis_gaming_cam-...`). If you want the exact display names, look up the sound IDs 401725, 463196 and 367087 on pixabay.com.
3. **Optional: add the course's real name and creator to `stylised-sword/CREDITS.md`.** The download files don't name them, so I described the course by its download packs. Your report PDF may have it.
4. **Optional:** delete `C:\Users\Shree Gowri\Documents\PortfolioBuild` (about 2 GB of working copies; everything is on GitHub).

**Round 3: 40 Ghosts playable build. Packaged OK, but NOT released (zip too big):**
- The Windows Shipping package built successfully, in `C:\Users\Shree Gowri\Documents\PortfolioBuild\40GhostsBuild\Windows` (start it with `ElectricDreamsSample.exe`).
- `40-Ghosts-Windows.zip` is **3.79 GB**, over your 2 GB limit. Following your rule, I created no GitHub Release and added no download button.
- The size is almost all one already-compressed file (the 3.7 GB game content pack), so zipping can't shrink it.
- Your Config files and .uproject are unchanged (checked with fingerprints before and after).
- **To do (optional):** share the zip some other way, such as Google Drive or OneDrive. Note: if you post it, it contains cooked Epic/Megascans/Fab content inside a packaged game, which those licenses normally allow (unlike raw files). Or delete it to free disk space (see below).
- **Disk space:** C: is now 95% full (55 GB free). Safe to delete if you don't need them:
  - `PortfolioBuild\40-Ghosts-Windows.zip` (3.8 GB)
  - `PortfolioBuild\40GhostsBuild` (3.7 GB)
  - `PortfolioBuild\fbsrc` (2 GB, the Unity copy)
  - In your Unreal project, `Saved\StagedBuilds` (3.7 GB) and `Saved\Cooked` (0.6 GB). Both are packaging leftovers that Unreal rebuilds when needed.

**Round 4: game test passed. OneDrive upload did NOT happen:**
- **Test passed.** The packaged game ran windowed at 1280×720 and was still running after 60 seconds (3.8 GB of memory). It loaded the castle level, ghosts attacked, and the HUD showed "DEFEAT... The ghosts took you." at 49 s. Screenshot: `40-ghosts-build-test.png` (next to this file). Then it closed normally.
- **Copied** `40-Ghosts-Windows.zip` to `C:\Users\Shree Gowri\OneDrive\40 Ghosts\`. Sizes match (3,785,172,471 bytes).
- **It never uploaded.** I watched it for the full 60 minutes and it stayed "waiting to upload" the whole time.
  - OneDrive isn't uploading anything at all. Files edited on 18 and 20 Dec (your .uproject, sword13.blend) are also still waiting. Its diagnostics log was last updated on 5 Dec.
  - The likely reason is that your OneDrive storage is full: the 47 GB Unreal project lives inside your OneDrive folder, and the free plan is 5 GB. I couldn't confirm this from the PC.
- **So, following your steps:** no share link, no download button, and the original zip was **not** deleted.

**What you need to do (Round 4):**
1. **Open OneDrive** (the cloud icon by the clock) and see what it says, for example "storage full" or "paused".
   - If storage is full, the simplest fix is to stop syncing the big Unreal project (OneDrive → Settings → Account → Choose folders) or move it out of OneDrive. Note: that folder is your real project, so do this yourself, carefully.
2. **Once `40 Ghosts\40-Ghosts-Windows.zip` shows a green tick:** right-click it → Share → set "Anyone with the link can view" → Copy link. Send me the link and I'll add the "Download for Windows (3.8 GB)" button.
3. **After it has a green tick,** you can delete `Documents\PortfolioBuild\40-Ghosts-Windows.zip` to free 3.8 GB.
   - Right now there are two copies taking 7.6 GB, and C: is about 95% full. If you'd rather not use OneDrive for it, delete the copy in `OneDrive\40 Ghosts` instead.

**Round 5: 40 Ghosts download is live (Google Drive):**
- The 40 Ghosts card now has a **"Download for Windows (3.5 GB)"** button next to "View code". It links to your Google Drive file and opens in a new tab. Under it is the note "Windows only · unzip, then run ElectricDreamsSample.exe".
- The 40-ghosts README has the same link and note under a new "Play it" heading.
- I checked it on the live site: the button shows, and the link opens "40-Ghosts-Windows.zip - Google Drive" with a Download button. The browser I used isn't signed in to Google, so the file really is public.
- I deleted the stuck OneDrive copy (`OneDrive\40 Ghosts\40-Ghosts-Windows.zip`). The empty `40 Ghosts` folder is still there.
- I kept `Documents\PortfolioBuild\40-Ghosts-Windows.zip`, as you asked.
- This replaces the Round 4 OneDrive to-do items 2 and 3. Item 1 still stands: your OneDrive isn't syncing at all, so check it.

**Round 6: explanatory code comments removed (code unchanged):**

| Repo | Files changed | Whole comment lines deleted | Trailing comments cut from code lines | Check |
|---|---|---|---|---|
| 40-ghosts (C++ + Build.cs) | 3 | 70 | 1 | code identical apart from comments; no code line removed |
| flappy-bird-remake (C#) | 17 | 91 | 24 | Unity 6000.4 recompiled all 3 assemblies: 0 errors |
| RoadWatch-final (Python) | 119 | 396 | 129 | `py_compile` on all 313 .py files: 0 failed; syntax tree identical in all 119 changed files |
| stylised-sword | — | — | — | no code in it |
| **Total** | **139** | **557** | **154** | |

- **Kept:** license/copyright headers (Epic's included), `# noqa` / `# pragma` / coding lines, `#region` / `#pragma`, all attributes and `UPROPERTY` / `UFUNCTION` / `UCLASS` macros with their meta tags, and Python docstrings. Docstrings are part of the code itself, not comments.
- **Not touched:** RoadWatch's 60 non-Python files (44 PowerShell, 8 batch, 5 .mjs, 1 .js, 1 .ts, 1 Solidity). You only listed checks for C#, C++ and Python. Ask me if you want those done too.
- READMEs, CREDITS.md, the website and your original project folders were not changed.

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


---

# Fix-up round (21 Dec 2026)

## 1. RoadWatch (now public)
- Logged out, https://github.com/GG20112004/RoadWatch-final now returns 200.
- **Secret scan** of the current files and the full history (2 commits, 791 files). Checked for: `.env`, key and cert files, credential/secret files, private keys, GitHub/OpenAI/AWS/Google/Slack tokens, `user:pass@` URLs, 64-hex blockchain private keys, tracked user databases, and password literals.
  - **Nothing real found.** The only hits were test fixtures with fake values: `tests/test_mfa.py` uses `JBSWY3DPEHPK3PXP` (the standard public example TOTP secret), and the tests use `rtsp://user:secret@cam`-style URLs. No users file or database is tracked. `.streamlit/config.toml` is only theme settings. `hardhat.config.ts` has no accounts or keys.
  - No removal commit was needed.
- README.md replaced with `Downloads\README_roadwatch accurate.md`, word for word. No placeholders. That was the only file changed (commit 433da8a).
- Site: removed `hidden` from the RoadWatch "View code" button. Also added the code link to the site README.

## 2. Sounds
- flappy-bird-remake: added `Assets/Audio/CartoonJump.mp3`, `AlexaCollect.mp3` and their `.meta` files. They are byte-identical to the Pixabay downloads in `SFX_Import/`. Removed my earlier `Assets/Audio/README.txt`. Added CREDITS.md.
- 40-ghosts: added `Content/Audio/SFX_Scream.uasset` (Pixabay, DRAGON-STUDIO, `dragon-studio-scary-scream-401725.mp3`) and `Content/HoldTheCastle/Audio/SFX_GhostBreathLoop.uasset` (generated for the project). Added CREDITS.md.
- Not added: `SFX_Wind`, `SFX_Footstep`, `SFX_Gunshot`. The project's own WORK_LOG says they're duplicates of Electric Dreams `fx_amb_quad_global_lp`, `fx_Physics_Boulder_Impact_03` and the template `FirstPersonTemplateWeaponFire02`, which makes them Epic content (point 6).
- All files are well under 95 MB (the largest is 0.7 MB).

## 3. Sword .blend
- Looked in `Downloads\swordInTheStone4_downloadFiles_part2.zip`, `..._part3` (folder and zip), and the course downloads inside `Blender stuffs\SwordInTheStone\downloads`.
  - The only text files are "READ ME IF YOUR SWORD REFERENCE LOOKS PINK.txt" (a Blender version tip) and `Lazy Nodes/READ ME FIRST.txt` ("This toolkit is meant to be educational purposes only.").
  - The Lazy Nodes line covers only the Lazy Nodes toolkit, and `sword13.blend` contains none of its node groups (checked in Blender).
  - No license or terms covering the rocks, textures, HDRI or reference image were found, so under your rule ("not mentioned" means push), the full file went up.
- Pushed `sword13.blend`, a byte-identical copy of your original. Your original was not opened for editing. The packed rocks, rock textures and reference image are inside it. The 4 linked textures and the HDRI are at the same relative paths, and Blender confirmed all 5 resolve in the repo copy.
- Added CREDITS.md and a `.gitignore` for `*.blend1`.

## 4–5. Wording and placeholders
- index.html sword bullet 1 is now "Recreated a stylised sword in Blender, inspired by other artists' designs".
- stylised-sword README: the same bullet replaced "Modelling the sword and the stone base", and I added the practice-recreation line under the intro. `ADD_RENDER_IMAGE_HERE` became `renders/sword-render.png`.
- 40-ghosts and flappy-bird-remake: deleted the `[Gameplay video](ADD_YOUTUBE_LINK_HERE)` line only.
- RoadWatch and portfolio READMEs had no placeholders.

## Fix-up round: live check (after Pages rebuilt commit 81d9a63)
- Desktop: all 5 buttons visible (4 × View code + Play in browser). 4/4 videos load (79s, 61s, 83s, 20s), 4/4 posters return 200, 19/19 screenshots load. The sword bullet and the About years show correctly.
- Logged out, all return 200: 40-ghosts, flappy-bird-remake, RoadWatch-final, stylised-sword, the game page and its .wasm/.data, the sword render, and all three CREDITS.md files.
- The RoadWatch-final README on GitHub is byte-identical to `README_roadwatch accurate.md`.
- Mobile (375px): no horizontal scroll, all 5 buttons visible, all 4 videos load.


---

# Round 3: 40 Ghosts Windows build (21 Dec 2026)

- **Setup:** UE 5.8 (launcher install) and Visual Studio 2022 with C++ tools were already installed.
  - C: had 73 GB free, too little to copy the 62 GB project (Content + DerivedDataCache) and still cook. So I packaged the original project in place, with every option passed on the command line.
  - Fingerprinted `ElectricDreamsEnv.uproject` and all `Config/*.ini` before packaging.
- **Attempt 1:** the shell couldn't find `RunUAT.bat` (a working-folder issue), so nothing ran.
- **Attempt 2:** failed at the C++ build in about 1 second.
  - Cause: `ElectricDreamsSample.Target.cs` uses older warning settings, which UE 5.8's installed engine rejects for a game target that shares the engine's build environment.
  - The usual fix is editing that file, which would change your project settings, so I didn't.
- **Attempt 3 (worked):** same command plus `-ubtargs=-OverrideBuildEnvironment`, Unreal's command-line switch for that exact case. No project file was changed.
  - Command: `RunUAT BuildCookRun -project=...ElectricDreamsEnv.uproject -noP4 -platform=Win64 -clientconfig=Shipping -build -cook -map=/Game/HoldTheCastle/Maps/L_Title+/Game/CastleAssets/CastleEnvironment -stage -pak -compressed -archive -archivedirectory=...\40GhostsBuild -unattended -utf8output -nodebuginfo -ubtargs=-OverrideBuildEnvironment`
  - Result: BUILD SUCCESSFUL in 6 min 37 s. Cooked 1,637 packages with exit code 0. There were "dependency does not exist" display notes for some unused Megascans/PivotPainter textures, but no errors.
  - Maps: `L_Title` (the GameDefaultMap) and `CastleAssets/CastleEnvironment` (the level the title screen opens, per your project WORK_LOG).
- **Settings check after packaging:** all fingerprints match, so no settings changed.
- **Generated files in the project folder:** packaging wrote its normal outputs there. These are not settings:
  - `Binaries/Win64/ElectricDreamsSample-Win64-Shipping.*`
  - `Saved/Cooked` (595 MB)
  - `Saved/StagedBuilds` (3.7 GB)
  - `Intermediate/` build files
- **Output:** `PortfolioBuild\40GhostsBuild\Windows` (3.7 GB), with `ElectricDreamsSample.exe` inside.
- **Zip:** `PortfolioBuild\40-Ghosts-Windows.zip`, made with maximum compression, is 3,785,172,471 bytes (3.79 GB).
  - That's over 2 GB, so per your instruction: **no Release, no upload, no button**. The site is unchanged.
  - Almost all the size is `ElectricDreamsEnv-Windows.ucas` (3.71 GB), which is already compressed.
- **Not done:** I didn't launch the packaged game. Your README mentions GPU crashes, it would open full-screen on an unattended PC, and with no release it wasn't needed.


---

# Round 4: test the build, upload to OneDrive (21 Dec 2026)

## Step 9: game test (PASSED)
- Ran `40GhostsBuild\Windows\ElectricDreamsSample.exe -windowed -ResX=1280 -ResY=720` at 02:06:39.
- At 02:07:39 (60 s later) both processes were alive: the launcher (PID 15688) and `ElectricDreamsSample-Win64-Shipping` (PID 31868, window "ElectricDreamsEnv", 3,808 MB). No crash.
- Screenshot of its window, taken with the Windows PrintWindow call: `40-ghosts-build-test.png`.
  - It shows the castle level at night, a ghost, the player's gun, and the end screen: "DEFEAT... The ghosts took you. Ghosts banished: 0, Time: 49 s".
  - So the title → level change, enemy AI, damage, HUD and lose condition all work in the packaged build.
  - The black area at the right and bottom is the capture canvas (display scaling), not part of the game.
- Closed it with a normal window close. Both processes exited, so no force-kill was needed.

## Step 10: OneDrive (did NOT complete)
- The zip was at `Documents\PortfolioBuild\40-Ghosts-Windows.zip`, not inside `40GhostsBuild\` as the instructions said. Same file.
- Created `C:\Users\Shree Gowri\OneDrive\40 Ghosts\` and copied the zip in. Sizes match: 3,785,172,471 = 3,785,172,471.
- Watched its sync state (Windows `System.StorageProviderState`) every minute from 02:08 to 03:08 (60 minutes). It was **4 = "pending upload" the whole time** (log: `PortfolioBuild\sync.log`).
- Why, as far as I could tell:
  - OneDrive.exe was running but idle (0 CPU, 0 MB/s upload).
  - Files changed on 18 Dec and 20 Dec in your OneDrive (`ElectricDreamsEnv.uproject`, `WORK_LOG.md`, `sword13.blend`) are also stuck at "pending upload".
  - `SyncDiagnostics.log` was last written on 5 Dec. OneDrive's detailed logs are encoded, so I couldn't read the exact reason.
  - The most likely cause is that cloud storage is full. I could not confirm it.
- **Share link:** the built-in browser isn't signed in to OneDrive, and I can't sign in for you. So: **Gowri needs to right-click the file → Share → copy link** (once it has finished uploading).
- **No "Download for Windows" button was added**, because there's no link. The site is unchanged except for this log and the test screenshot.

## Step 11: disk space (SKIPPED)
- Not done, because the OneDrive copy never finished uploading. Both copies of the zip still exist. Nothing was deleted.


---

# Round 5: Google Drive download button (21 Dec 2026)

- Link: https://drive.google.com/file/d/1Bu8H7T4OSZ7LkrLCtYxAi3PB6K73H9Jc/view?usp=sharing
  - A logged-out request returned 200 with no sign-in redirect.
- **index.html:** in the 40 Ghosts card's actions, added `<a class="btn primary" ... target="_blank" rel="noopener">Download for Windows (3.5 GB)</a>` before "View code". Under the buttons I added `<p class="note">Windows only · unzip, then run ElectricDreamsSample.exe</p>`.
- **style.css:** added a small muted `.note` style.
- **40-ghosts README:** added a `## Play it` section after the intro, with the link and the same note.
- Pushed both repos, and Pages built commit 649b4c5.
- **Live check:**
  - The button is visible, the href is correct, and it has `target=_blank` and `rel=noopener`. The note shows. The page now has 6 buttons.
  - Clicking it opened "40-Ghosts-Windows.zip - Google Drive", which reads "This file is too large to preview" with a Download button. That is the normal Drive page for a 3.5 GB file, seen by a visitor who isn't signed in.
- **Deleted** `C:\Users\Shree Gowri\OneDrive\40 Ghosts\40-Ghosts-Windows.zip` (3,785,172,471 bytes; it never uploaded). The folder is left empty.
  - **Kept** `Documents\PortfolioBuild\40-Ghosts-Windows.zip`.
  - C: has 53.6 GB free.


---

# Round 6: remove explanatory comments (21 Dec 2026)

- **Tool:** `PortfolioBuild\tools\strip_comments.py`, which I wrote for this. It reads code the way the compiler does, so comment-like text inside strings (`"http://..."`, `"a # b"`, `@"..."`) is never touched.
  - It deletes lines that are only comments, and cuts comments that come after code on a line (plus the spaces before them).
  - Comments in the middle of a code line are left alone.
  - Kept: lines mentioning copyright/license/SPDX, Python shebang/coding/`type:`/`noqa`/`pragma`/`fmt`/`pylint`/`isort`/`mypy` directives, C# `<auto-generated>` / ReSharper markers. `#region` / `#pragma` aren't comments, so they're untouched.
  - Built-in safety check, run on every file: the code with all comments removed must be identical before and after (ignoring whitespace), and the number of code lines must match. Otherwise it aborts. It never aborted.
  - Tested first on samples with comment text inside strings, verbatim strings, attributes, `#region`, docstrings and `# type:` / `# noqa`.
- **Only the GitHub copies were edited** (`PortfolioBuild\40-ghosts`, `flappy-bird-remake`, `rw`). Line endings and UTF-8 BOMs were preserved.
- **40-ghosts:**
  - HealthComponent.h: 52 lines. HealthComponent.cpp: 13 lines + 1 trailing (`Super::BeginPlay();`). ElectricDreamsSample.Build.cs: 5 lines (Epic's template "Uncomment if…" hints).
  - The Epic copyright headers stay.
  - Independent diff check: every removed line is a comment, and the only "changed" line is `Super::BeginPlay();` losing its trailing comment.
  - Unreal will no longer show the removed `/** */` text as editor tooltips. Compiling isn't affected.
- **flappy-bird-remake:** 17 .cs files, 91 lines + 24 trailing.
  - Compile check: copied the stripped scripts into the Unity build copy (`PortfolioBuild\fbsrc`, not your project) and ran Unity 6000.4.0f1 in batch mode.
  - The log shows "Requested script compilation", then Csc rebuilt FlappyGame.dll, FlappyGame.Editor.dll and FlappyGame.Tests.dll. There were 0 `error CS` messages, and it exited successfully.
- **RoadWatch-final:** 119 of 313 .py files changed, 396 lines + 129 trailing.
  - `python -m py_compile` on all 313 files: 0 failures.
  - `ast.dump` comparison of HEAD and the new version: identical for all 119 changed files, so the code is provably unchanged.
  - The kept `# noqa: E402` (6) and `# pragma:` (7) lines are still there.
- Commits: "Remove explanatory code comments" in each of the 3 repos, all pushed (branches even with origin).
