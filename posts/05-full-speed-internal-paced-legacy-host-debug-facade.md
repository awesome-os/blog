---
title: "05 — Full-Speed Internal, Paced Legacy Host: Inventing the Host Debugging Facade"
slug: "05-full-speed-internal-paced-legacy-host-debug-facade"
date: "2026-11-19"
tags: ["awesome-os", "host-debug-facade", "b8g-sect-1", "wgpu", "crash-logs", "bin-shim"]
summary: "When an internal microkernel runs so fast that legacy host OS drivers crash before they can flush their own crash logs — how HostDebugFacadeIntersection paces legacy boundaries while keeping internal B8G at full speed."
---

# 05 — Full-Speed Internal, Paced Legacy Host: Inventing the Host Debugging Facade

> **Anchored Code:**
> - Portable B8G-SECT-1 Core: [`intersections/host-debug-facade/index.mts`](../../intersections/host-debug-facade/index.mts)
> - Host `fsync` Flight Recorder & 8 s Auto-Exit: [`intersections/host-debug-facade/flight-recorder.host.mts`](../../intersections/host-debug-facade/flight-recorder.host.mts)
> - Unified `bin-shim` CLI (`bin\host-debug.ps1`): [`intersections/host-debug-facade/cli.host.mts`](../../intersections/host-debug-facade/cli.host.mts)
> - Live `canvas-branch` Integration: [`sections/canvas-branch/cli.host.mts`](../../sections/canvas-branch/cli.host.mts)

---

## 1. A New Class of Problem: Crash-Log Starvation on Legacy Hosts

During verification of `@awesome-os/b8g-layout` (5,000-node flat-array layout solving in ~7 ms) and `sections/canvas-branch` (native `wgpu` + `winit` + `glyphon` IPC rendering), we hit a genuinely funny and revealing systems problem:

- Inside **Awesome-OS / B8G**, flat `SharedArrayBuffer` state transitions, CoW branch snapshots, and 48 B/quad projections run at **microsecond / sub-millisecond full speed**.
- At the **Legacy Host OS boundary** (`.host.mts` — Windows 11 DX12/Vulkan swapchain presentations, Win32 pipes, process spawns), firing un-debounced bursts into a legacy GPU driver — especially on hardware with marginal CPU or RAM timings — can **hard-reset the host machine before the legacy OS even has time to flush its own crash logs to disk**.

Slowing down the internal microkernel would be a crime. The bug isn't inside Awesome-OS — it's the impedance mismatch at the **legacy host boundary**.

---

## 2. The Solution: `HostDebugFacadeIntersection`

We introduced a dedicated `B8G-SECT-1` Intersection (**`intersections/host-debug-facade/`**) that sits strictly on `.host.mts` boundary layers:

1. **Internal B8G Full Speed (`internal` side):** Zero throttling on `computeFlatLayout`, `computeWindowManagerLayout`, CoW branching, or SAB mutations. Every internal call still executes immediately and increments `internalOpsTotal`.
2. **Legacy Host Back-Off (`host` side):**
   - **Latest-Wins Burst Coalescing (`debounceMs`):** 250 rapid internal `gpu.present` mutations collapse into 1 paced host submission with the latest frame.
   - **Per-Channel Pacing & Burst Cooldown (`minIntervalMs`, `maxBurstPerWindow`, `cooldownMs`):** Prevents hammering a legacy GPU driver or IPC pipe.
   - **Synchronous `fsync` Pre-Crash Breadcrumbs (`BEFORE` / `AFTER` / `ERROR`):** Before crossing into the legacy OS, `HostFlightRecorderSink` appends a sequenced NDJSON breadcrumb to `.b8g-logs/host-flight-recorder.ndjson`, calls `fs.fsyncSync`, and waits `preCallBreathMs`. After the host call returns, it flushes `AFTER` and waits `postCallSettleMs`.
   - **Post-Mortem Suspect Detection (`detectUnfinishedCrashBreadcrumbs`):** After a hard reboot, any `BEFORE` breadcrumb with no matching `AFTER` or `ERROR` (or a truncated final line) pinpoints the exact legacy host boundary call and payload that was in flight.
   - **8-Second Safety Auto-Exit Watchdog (`autoExitMs: 8000`):** Armed automatically in `diagnostic` and `paranoid` profiles so a stuck GPU overlay can never lock the legacy desktop (disable anytime with `--auto-exit 0`).

---

## 3. Unified Usage via `@awesome-os/bin-shim`

```powershell
bin\host-debug.ps1 profiles                                     # inspect off|gentle|diagnostic|paranoid
bin\host-debug.ps1 inspect                                      # detect unfinished BEFORE crash suspects
bin\host-debug.ps1 run --profile diagnostic -- canvas-branch    # paced + fsync breadcrumbs + 8s auto-exit
bin\host-debug.ps1 run --profile paranoid -- dev-catalog wgpu   # wrap any bin/ host tool safely
```
