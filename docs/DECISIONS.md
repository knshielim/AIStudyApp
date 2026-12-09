# Decisions

| Date | Decision | Why | Alternatives considered |
| --- | --- | --- | --- |
| 2026-12-09 | Commit to the session branch `claude/vigilant-babbage-5qf7q8` instead of `main` | The execution environment only authorises pushes to this branch; `main` did not exist on the remote. | Creating `main` (not permitted by the environment), `feature/overnight-build` |
| 2026-12-09 | Pin React 18.3, Vite 5.4, Tailwind 3.4, Zustand 4.5, Recharts 2.13 | Battle-tested versions matching the requested stack; avoids churn from very recent majors. | React 19 / Tailwind 4 |
| 2026-12-09 | zod schemas are the single source of truth; TS types are inferred | Import validation and compile-time types can never drift apart. | Hand-written interfaces + separate validators |
| 2026-12-09 | Topic "locked" state is derived, not stored | Unlock depends on prerequisite progress and thresholds; storing it would go stale. | Persisting `locked` status |
| 2026-12-09 | XP and badges are computed from data, not incremented | Undo, import and demo reset stay consistent; no double counting. | Event-sourced XP counter |
