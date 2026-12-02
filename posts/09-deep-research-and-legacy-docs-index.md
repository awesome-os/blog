---
title: "09 — Deep Research & Legacy Docs Index: Where Every Historical Finding Lives"
slug: "09-deep-research-and-legacy-docs-index"
date: "2026-11-19"
tags: ["awesome-os", "research", "documentation", "index", "sab-react", "firecracker", "wasmtime"]
summary: "A single, clean map of the 9-part OS research corpus, SAB-React memory-boundary findings, and legacy TODO/product migration notes so nothing is ever lost or buried in duplicate folders."
---

# 09 — Deep Research & Legacy Docs Index: Where Every Historical Finding Lives

> **Distilled From:** `documentation/research/01`–`09`, `documents/`, `Documentation-AwesomeOs-Products/PROPOSAL_APP_MIGRATION.md`, `TODO.md`, and `TODO-INTEGRATIONS.md`.

---

## 1. The 9-Part Awesome-OS Deep Research Corpus

Originally stored under `documentation/research/`, these nine studies established the theoretical and empirical backbone of B8G and StealifyLang:

1. **`01-compiler-architecture.md`** — Zero-AST project graph & sub-TU block CAS vs. legacy whole-program AST compilers.
2. **`02-stealify-vs-rust-and-zig.md`** — Where StealifyLang complements vs. wraps Rust (`b8g-rust`) and Zig (`b8g-zig`) behind global `.b8p` CAS.
3. **`03-os-scale-composition-and-v8-jit.md`** — How V8 JIT warms once across composable SAB arenas instead of paying cold startup per microservice.
4. **`04-dynamic-arenas-streams-and-snapshots.md`** — Zero-copy streaming arenas and Copy-On-Write V8 snapshot cloning.
5. **`05-hibernation-and-instant-resume-comparison.md`** — Sub-2 ms resume from frozen SAB/V8 snapshots vs. container cold boot.
6. **`06-kernel-failure-recovery-and-fault-isolation.md`** — Capability-gated fault domains and epoch-based revocation without kernel panics.
7. **`07-b8g-vs-firecracker-and-wasmtime.md`** — Memory density, cold-start latency, and syscall overhead comparison against Firecracker MicroVMs and Wasmtime.
8. **`08-arena-rollback-vs-gc-microbenchmarks.md`** — `O(1)` mark/reset & CoW snapshot rollback vs. tracing garbage collection pauses.
9. **`09-high-concurrency-scaling-and-network-benchmarks.md`** — Lock-free ring scaling and high-concurrency network throughput.

---

## 2. Core UI & Memory-Boundary Notes (`documents/`)

- **`SAB_REACT_ARCHITECTURE.md` & `JS_ENGINE_MEMORY_BOUNDARIES.md`:** Documented the transition from heap-allocated JS virtual DOMs to flat 48 B/quad `SabGpuQuadSlab` buffers (`@awesome-os/sab-react/gpu`) — which directly evolved into `@awesome-os/b8g-layout` (Blog Entry `#04`) and native `b8g-gfx-host`.
- **`PROPOSAL_APP_MIGRATION.md` (`Documentation-AwesomeOs-Products/`):** Blueprint for migrating legacy multi-repo web apps onto lazy-hydrated `B8G-SECT-1` Intersections.

---

## 3. Active Backlog & Wishlist Distillation (`TODO.md`, `TODO-INTEGRATIONS.md`)

Key enduring items carried forward from early `TODO` scratchpads (dropping obsolete one-off shell snippets):

- **Aligned Raw Image / Block Pipeline:** Maintain 512-byte-aligned block copies for bare-metal / QEMU image synthesis (`t2-release` & UEFI `BOOTX64.EFI`).
- **Gateway & Commerce Integrations:** Bring payment/commerce gateways (e.g. CCBill / AI-Buy asset generators) in strictly as capability-gated `B8G-SECT-1` Sections rather than standalone legacy Node services.
- **Repository Hygiene:** Keep `main` restricted to the 4 canonical zones + `bin/` + `docs/`, with upstream legacy forks quarantined on `legacy-bloat` and raw historical docs archived cleanly so future contributors start from clarity, not clutter.
