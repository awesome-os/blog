---
title: "Entry #22: Real Upstream Chromium Live, 333-Dep Wrapper Audit, AVSinkIntersection & The 1987 Holonomic Demoscene"
slug: "22-real-chromium-live-333-dep-audit-and-1987-holonomic-demoscene"
date: "2026-11-20"
tags: ["chromium", "b8g-abi", "third-party-audit", "wgpu", "demoscene", "1987", "av-sink", "zer0q"]
summary: "Real upstream Chromium chrome.exe (551 DLLs) built and launched live on Windows 11 with our ipcz SPSC fast-path and 3 zero-dep B8G-ABI DLLs; Tracks 1-7 100% done; 85.9% of Chromium third_party/ proven non-algo bloat; 5-Act 1987 Demoscene + Holonomic Puff MP4 captured cleanly via unified AVSinkIntersection."
---

# Entry #22: Real Upstream Chromium Live, 333-Dep Audit & The 1987 Holonomic Demoscene

Today crossed multiple major engineering thresholds across Awesome-OS, Chromium, WebGPU, and procedural media.

---

## 1. Real Upstream Chromium `chrome.exe` Built, Linked & Running Live (`exit 0`)
Inside `E:\b8g-chromium-real\src\out\B8gRelease\`, we completed a full Windows 11 release component build of real upstream Chromium with our `ipcz` SPSC lock-free fast-path (`third_party/ipcz/src/ipcz/router.cc`) and 3 zero-header `B8G-ABI` shared libraries compiled directly inside the Chromium GN graph:
- **`chrome.exe` (`2.49 MB`)** + **`chrome.dll` (`166.41 MB`)** + **`blink_core.dll` (`97.62 MB`)** + **`v8.dll` (`88.69 MB`)** + **`content.dll` (`61.25 MB`)** + **`skia.dll` (`19.85 MB`)** — **551 DLLs total (`1,298.95 MB`)**.
- **`b8g_ipcz_abi.dll` (`12 KB`)**, **`b8g_viz_abi.dll` (`11.5 KB`)**, **`b8g_mojo_abi.dll` (`13 KB`)** — built in **14 seconds**, dynamically loaded via `LoadLibraryA`, and verified live on real symbol addresses.
- **BSOD Forensics & Recovery:** After two hardware-level `STORAGE_EXCEPTION` reboots at high concurrency (`-j 20`), sweeping NUL-filled pre-allocated NTFS artifacts (`129` in `gen/`, `10` mid-write `.obj`/`.dll`, `3` headerless DLLs) and stabilizing at `-j 8` carried the entire build cleanly to `exit 0`.
- **Live Verification:** Launched visibly on the Windows 11 desktop via `launch-b8g-chrome.cmd` with zero UI degradation.

## 2. All 7 Original Roadmap Tracks 100% Complete (`abf93be3`)
- **Track 3.1 (`wgpu` GPU Images):** Added `SAB_UI_IMAGE_WGSL` + `ImagePipeline` (`Rgba8UnormSrgb` GPU texture cache + `image v0.25.10` PNG/JPEG/WebP decoder) to `packages/@awesome-os/b8g-gfx-host/native/src/{lib.rs,main.rs}`. Verified headless GPU render: `640x360 quads=1 images=1 labels=1 non_zero_pixels=230400`.
- **Track 3.4 (Dist Bundle):** Packaged release `b8g-gfx-host.exe` (`8.15 MB`) and `b8g_gfx_host.dll` (`6.83 MB`) into `dist/b8g-browser/win32-x64/`.

## 3. Empirical Audit of All 333 Chromium `third_party/` Directories (`3effa308`)
Before migrating dependencies onto our planned in-memory linker, `sections/chromium-build/third-party-algo-audit.host.mts` scanned all **333** `third_party/` directories against the **551** linked DLLs (`1,298.95 MB`):
- **`DEAD-WEIGHT`:** `177` dirs (`53.2%`, `286.14 MB` source)
- **`WRAPPER-OVER-WRAPPER`:** `81` dirs (`24.3%`, `256.59 MB` source)
- **`REPLACE-NATIVE`:** `28` dirs (`8.4%`, `73.86 MB` source — including 19 serializers/parsers, 6 compressors, 4 hashers)
- **`KEEP-ALGO`:** Only **`47` dirs (`14.1%`)** (~20–25 true irreducible web-runtime kernels).
- **Result:** **286 of 333 (`85.9%`)** `third_party/` directories can be eliminated, stubbed, or collapsed instead of wrapped.

## 4. Next-Gen Architecture Plans Committed
- **Track 8 (`ZER0Q` / `SUBSTRATE` / `UNATTENDED`):** Pairing Antigravity managed Linux sandboxes + Gemini with a deterministic `< 2 ms` Zero-Q CAS + KV control plane ([ZERO-Q-AGENT-RUNNER-PLATFORM-PLAN.md](../plans/ZERO-Q-AGENT-RUNNER-PLATFORM-PLAN.md)).
- **Track 9 (`V8 + B8G-ABI` Origin-Scoped In-Memory Linker):** Massive stub roll over Chromium + RAM-only `< 5 ms` relocator aligning surviving `KEEP-ALGO` deps onto per-origin `B8G_ARENA_V1` with `O(1)` disposal on `v8::Context` teardown ([CHROMIUM-V8-B8G-ABI-INMEM-LINKER-PLAN.md](../plans/CHROMIUM-V8-B8G-ABI-INMEM-LINKER-PLAN.md)).

## 5. Swarm-Authored 5-Act 1987 Demoscene Arena & Unified `AVSinkIntersection` (`55bb8ebe`, `30858ac0`, `79770c3f`)
- **5 parallel swarm workers** authored 7,942+ lines of deterministic 60 FPS Canvas choreography (`act1-neon-dojo.js` through `act4-periodic-finale.js` + `b8g-holonomic-puff-vs-all.html`) in under 5 minutes.
- **Act 5 (`act5-demoscene-1987.js`):** Old-school 1987 assembler demoscene tribute (Amiga Copperbars, 3D Starfield, Sinus Plasma, Translucent 3D Glenz-Vector Icosahedron, 128 BPM Vector-Bob Tunnel, x86/68000 register telemetry, Sine-Wave Greetz Scroller) + warm low-pass-filtered 8-bit chiptune BGM.
- **Architectural Fix (`AVSinkIntersection`):** Eliminated host speaker bleed during headless capture by binding Video + Audio to one single capability sink (`?sink=capture` → `videoTracks=1`, `audioTracks=1`, `hostSpeakers=MUTED(0dB)`). Captured verified **`210.91 MB`** 1280×720 60 FPS MP4 (`has_ftyp=True`, `has_avc1=True`, `has_mp4a=True`).

## 6. Bonus Real-World Rescue
- Bypassed stalled Windows Explorer lookup on a scratched 2011 CD-R (`\\.\F:`) with a custom C# `ddrescue`-style adaptive block dumper, recovering **98.5%** (`120,226 / 122,082` sectors, **176** `.JPG` photos) in 5m 55s and auto-mounting `E:\cd-recovery\20_Dez_2011.iso` on `H:\`.
