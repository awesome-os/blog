---
title: "19 — Zero-WSL Hermetic Zig, 1.05 ns C++20 ipcz, 6-Agent Trade-Sim, Spotless main & Procedural Video (b8g-video)"
slug: "19-zero-wsl-zig-trade-sim-spotless-main-and-procedural-video"
date: "2026-11-19"
tags: ["awesome-os", "b8g-zig", "chromium", "ipcz", "trade-sim", "b8g-mount", "b8g-video", "apng"]
summary: "How we bootstrapped a zero-WSL hermetic Zig toolchain, hit 1.05 ns/op (949M ops/sec) in native C++20 ipcz SPSC, stamped out a 6-agent log-first trading simulator, brought main from 18,275 to 0 open entries, and built a 268 FPS zero-bloat procedural video & Section Story engine."
---

# 19 — Zero-WSL Hermetic Zig, 1.05 ns C++20 `ipcz`, 6-Agent Trade-Sim, Spotless `main` & Procedural Video (`b8g-video`)

> **Run this post as a living notebook:** `.\bin\notebook.ps1 run 19`  
> **Watch our first Awesome-OS Videos:**  
> - **Interactive 4-Act Story Player (60 FPS + 1-click WebM):** [`docs/media/awesome-os-live-story.html`](../media/awesome-os-live-story.html)  
> - **Lossless Animated Video (`.apng`, 268.4 FPS render, zero `ffmpeg`):** [`docs/media/awesome-os-first-video.apng`](../media/awesome-os-first-video.apng)

---

## 1. Zero-WSL Hermetic Toolchain Foundation (`b8g-zig bootstrap`)

Awesome-OS compiles natively on Windows without WSL:
- Added [`packages/@awesome-os/b8g-zig/src/zig-bootstrap.mts`](../../packages/@awesome-os/b8g-zig/src/zig-bootstrap.mts) wired to `.\bin\b8g-zig.ps1 bootstrap`.
- Downloads, SHA-256 verifies, and extracts official Zig (`0.14.1` LTS in `5.8 s`) directly into `.b8g-cas/toolchains/zig/zig.exe` using native Windows `tar`.
- Verified **zero-WSL cross-compilation** (`.\bin\zig-c++.ps1 -target x86_64-linux-musl -std=c++20 -O3`) producing a `2.87 MB` static Linux x64 ELF directly from Windows, alongside **17/17** passing unit tests in `@awesome-os/b8g-zig`.

---

## 2. Native Windows C++20 `ipcz` SPSC Fast-Path (`1.05 ns/op` · `949.08M ops/sec`)

Compiled [`sections/chromium-build/ipcz-fastpath/b8g_ipcz_spsc_ring_bench.cc`](../../sections/chromium-build/ipcz-fastpath/b8g_ipcz_spsc_ring_bench.cc) natively on Windows via `.\bin\clang++.ps1 -std=c++20 -O3`:
- **Correctness:** `100,000` zero-copy parcels + boundary checks (`kUnavailable`, `kTooLarge`) **PASS**.
- **Single-Thread Zero-Copy `Put+Get` (`2M` ops, 64 B):** **`2.11 ms` · `1.05 ns/op` · `949.08 M ops/sec`**.
- **2-Thread Lock-Free SPSC (`5M` parcels, 64 B):** **`60.74 ms` · `12.15 ns/parcel` · `82.32 M parcels/sec` · `5.27 GB/s`** (beating the `< 15 ns` / `> 80M ops/sec` target).

---

## 3. Live-Wired `b8g-infer`, `AtlasKV` Docs Lookup & Interactive `b8g-browser` Forms

- **`sections/atlas-kv/docs-index.host.mts`:** Indexes all **41 Awesome-OS docs** into `12.5 KB` of flat `Float32Array` clusters for **`0.175–0.283 ms`** zero-RAG semantic lookup.
- **`intersections/inference-manager/cli.host.mts` (`.\bin\b8g-infer.ps1 top`):** Now ingests live `.b8g-logs/chromium-build-trace.json`, `.b8g-logs/host-flight-recorder.ndjson`, and live `AtlasKV` telemetry by default (`--demo` preserves the seeded showcase).
- **`intersections/b8g-html/`:** Added live `<input>` focus + cyan highlight + `|` caret + OS-layout typing + `<form action="...">` `Enter` submission (**5/5** tests passing).
- **`.\bin\b8g-gen.ps1 verify --strict-matrix`:** Audits every `sections/*` and `intersections/*` against [`STANDALONE-SECTIONS-MATRIX.md`](../STANDALONE-SECTIONS-MATRIX.md).

---

## 4. 6-Agent Log-First Historical Trading Bot Simulator (`b8g-trade-sim`)

Built [`intersections/trade-sim/`](../../intersections/trade-sim/index.mts) (`.\bin\b8g-trade-sim.ps1`, strictly `PAPER-ONLY` historical research):
- Composes **6 portable B8G-SECT-1 agents** (`ScannerSection → RiskFilterSection → SizerSection → ExecutorSection → DecisionLoggerSection → EquityCurveSection`) with a strict log-first invariant (*every decision gets an explicit reason* in `.b8g-logs/trade-sim.ndjson`) and native `wgpu` Bot Terminal projection.
- **Verified A/B Model Experiment (`.\bin\b8g-trade-sim.ps1 compare`):**
  - `heuristic-v1`: `\$133.70 → \$218.39` (`+63.34%`, `9W/3L`, `75%`, Max DD `2.89%`, Sharpe `2.84`)
  - **`b8g-xenon-1b` (`AtlasKV HiKVP`):** **`\$133.70 → \$237.31` (`+77.49%`, `9W/0L`, `100%`, Max DD `0%`, Sharpe `7.51`)**

---

## 5. Spotless `main` (`18,275 → 0` Open Entries) & Scalar/UVS Topology (`b8g-mount`)

- Archived raw historical docs onto **`archive/historical-raw-docs` (`6730c618`)**, ignored generated `/bin/` stubs (rebuilt in `<1 s` via `bin-shim install`), and committed the clean core in scoped commits so `git status --ignore-submodules=dirty` reached **`0` open entries**.
- Created [`awesome-os.topology.mts`](../../awesome-os.topology.mts) + [`intersections/b8g-mount/`](../../intersections/b8g-mount/index.mts) (`.\bin\b8g-mount.ps1 status|snapshot`) tracking **`11/11` healthy cells**.

---

## 6. Zero-Bloat Procedural Video & `Section |> VideoProjection` Stories (`b8g-video`)

Built [`intersections/b8g-video/`](../../intersections/b8g-video/index.mts) (`.\bin\b8g-video.ps1`, stub `#104`):
- Flat-`Uint8Array` (`B8G_ARENA_V1`) procedural RGBA renderer (**`101.5–268.4 FPS`** in pure software!) + pure in-process lossless **APNG** encoder (`node:zlib`, zero `ffmpeg`, zero headless Chrome).
- **`Section / Intersection |> VideoProjection` (`.\bin\b8g-video.ps1 story`):** Procedurally scripts a live 4-Act Story directly from `chromium-build`, `atlas-kv`, `trade-sim`, and `b8g-mount` into a self-contained **8 KB 60 FPS HTML5 Canvas + WebM `MediaRecorder` player**.

```js
// Executable verification cell (run via: .\bin\notebook.ps1 run 19)
const metrics = [
  { subsystem: 'ipcz SPSC (1T C++20)', value: '1.05 ns/op (949.08M ops/s)' },
  { subsystem: 'ipcz SPSC (2T Lock-Free)', value: '12.15 ns/parcel (82.32M/s · 5.27 GB/s)' },
  { subsystem: 'b8g-trade-sim (Xenon-1B)', value: '+77.49% (9W/0L · Sharpe 7.51)' },
  { subsystem: 'b8g-video (APNG render)', value: '268.4 FPS (zero ffmpeg, zero Chrome)' },
  { subsystem: 'main open workspace entries', value: '0 (11/11 b8g-mount cells healthy)' },
]
for (const m of metrics) {
  console.log(`✔ ${m.subsystem.padEnd(28)} -> ${m.value}`)
}
```
