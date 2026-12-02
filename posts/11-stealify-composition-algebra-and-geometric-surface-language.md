---
title: "11 — Stealify Composition Algebra & Geometric Surface Language (wedge, meet, project, evolve)"
slug: "11-stealify-composition-algebra-and-geometric-surface-language"
date: "2026-11-19"
tags: ["awesome-os", "stealifylang", "algebra", "geometric-algebra", "b8g-sect-1", "b8g-gen"]
summary: "Why we built BOTH the 4-operator Composition Algebra (wedge ^, meet &, project |>, evolve ∇) AND the zero-AST `alg` geometric surface language — plus live executable `alg` cells right inside `bin/notebook`."
---

# 11 — Stealify Composition Algebra & Geometric Surface Language

> **Anchored Code:**
> - Algebra + Zero-AST `alg` Compiler: [`packages/@awesome-os/stealify-schema/src/algebra.mts`](../../packages/@awesome-os/stealify-schema/src/algebra.mts)
> - Unit Tests: [`packages/@awesome-os/stealify-schema/src/algebra.test.mts`](../../packages/@awesome-os/stealify-schema/src/algebra.test.mts)
> - Correct-by-Construction Generator & Invariant Gate: [`intersections/b8g-gen/README.md`](../../intersections/b8g-gen/README.md) (`bin\b8g-gen.ps1`)
> - **Run this post live:** `.\bin\notebook.ps1 run 11`

---

## 1. The 4 Universal Operators of Awesome-OS

1. **`wedge(id, A, B)` (`^`):** Exterior product of orthogonal Sections. Any field collision collapses to `never` at type-check time and throws `WedgeCollapseError` at runtime.
2. **`meet(c1, c2)` (`&`):** Meet-semilattice capability narrowing — authority can only shrink, never escalate.
3. **`project(M, Chart)` (`|>`):** Manifold chart projection separating full-speed internal SAB math from damped legacy host boundaries (`host(diagnostic, 8000ms) -> wgpu`).
4. **`evolve(S, delta)` (`∇`) & `rollback(S)`:** Monotonic CoW epoch transitions with `O(1)` snapshot rollback.

---

## 2. Live Executable `alg` Cell (Compiled Directly by `bin\notebook.ps1 run 11`!)

```alg
blade WindowLayout @sab-ring { wmMode: string(32), activeId: int32 }
blade Telemetry    @sab-ring { fps: float64, frameMs: float64 }
manifold Desktop = WindowLayout ^ Telemetry
chart NativeGpu  = Desktop |> host(diagnostic, 8000ms) -> wgpu
```
