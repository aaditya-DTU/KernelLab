## Overview

KernalLab is a portfolio-grade educational web app built to make CPU scheduling genuinely understandable. Instead of static diagrams, every algorithm runs as a pure JavaScript simulation in the browser, configure real processes, watch the Gantt chart animate in real time, and inspect per-process metrics the moment the simulation finishes.

The project covers the full spectrum: theory, interactive simulation, OS architecture internals, production implementations in JS/Python/C, real-world usage in Linux/Windows/Kubernetes/FreeRTOS, and a scored quiz with instant feedback.

---

## Features

### Interactive Simulator
- Add up to 8 processes with configurable arrival time, burst time, and priority
- Switch between all 7 algorithms with one click — UI adapts (priority column appears, quantum slider shows for RR/MLFQ)
- Animated Gantt chart with per-slot tooltips, shimmer on the currently executing slot, and step-by-step playback
- Per-process metrics table: completion time, turnaround, waiting, and response time
- Summary cards with animated numbers: avg waiting, avg turnaround, avg response, CPU utilization %, throughput
- Toast notifications on every action — run, switch algorithm, add/remove process, copy code

### Algorithms Covered

| Algorithm | Type | Key Property |
|---|---|---|
| FCFS | Non-Preemptive | Simplest — pure arrival order |
| SJF | Non-Preemptive | Optimal average waiting time |
| SRTF | Preemptive | Preemptive SJF — globally optimal |
| Round Robin | Preemptive | Fixed time quantum, no starvation |
| Priority (Non-Preemptive) | Non-Preemptive | Static priority, run to completion |
| Priority (Preemptive) | Preemptive | Preempt on higher-priority arrival |
| MLFQ | Adaptive | 3-level queue, auto-demotes CPU-bound processes |

Each algorithm page has: concept explanation, step-by-step walkthrough, pros/cons, pseudocode, JS/Python/C implementations, and real-world usage.

### Content Pages

| Route | Content |
|---|---|
| `/` | Animated CPU hero, 3D tilt algorithm cards, floating particles |
| `/concepts` | Process, PCB, states, burst cycle, scheduler types, criteria, preemption, context switching |
| `/algorithms` | Comparison table + grouped card directory |
| `/algorithms/:id` | Full algorithm deep dive with live simulator shortcut |
| `/simulator` | Interactive live simulation with animated playback |
| `/architecture` | OS scheduler pipeline, ready queue data structures, Linux CFS (vruntime/weights/red-black tree), Windows NT, real-time scheduling (RM + EDF), SMP/NUMA |
| `/implementation` | PCB structures, Gantt output, min-heap, metrics calculator — JS/Python/C |
| `/real-world` | Linux, Windows NT, macOS GCD, Kubernetes, PostgreSQL, FreeRTOS |
| `/quiz` | 11 questions, live per-answer feedback, animated score reveal, explanations |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build | Vite 8 |
| Styling | Tailwind CSS 3 (custom design token system) |
| Routing | React Router v7 |
| State | Zustand |
| Code blocks | react-syntax-highlighter |
| Charts | Recharts |

All scheduling algorithms are implemented as **pure JS functions** in `src/lib/schedulers/` — no backend, no API, everything runs in the browser.

---

## Getting Started

```bash
# Clone
git clone https://github.com/yourusername/KernalLab.git
cd KernalLab

# Install
npm install

# Dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview build
npm run preview
```

---

## Project Structure

```
schedos/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── Layout.jsx          # Animated collapsible sidebar + page transitions
│   │   ├── ui/
│   │   │   └── index.jsx           # Badge, CodeBlock (with copy toast), Tabs, MetricCard
│   │   └── simulator/
│   │       ├── GanttChart.jsx      # Animated Gantt with playback + tooltips
│   │       ├── ProcessTable.jsx    # Editable process table with enter/exit animations
│   │       └── MetricsPanel.jsx    # CountUp metric cards + staggered breakdown table
│   ├── pages/
│   │   ├── Home.jsx                # Hero, particle system, magnetic CTA, 3D tilt cards
│   │   ├── Concepts.jsx            # OS fundamentals with scroll-reveal sections
│   │   ├── AlgorithmList.jsx       # Comparison table + grouped card directory
│   │   ├── AlgorithmDetail.jsx     # Full per-algorithm deep dive
│   │   ├── Simulator.jsx           # Live scheduler with animated Gantt
│   │   ├── Architecture.jsx        # OS internals, Linux CFS, Windows NT, RT scheduling
│   │   ├── Implementation.jsx      # JS / Python / C implementations with copy
│   │   ├── RealWorld.jsx           # Production system case studies
│   │   └── Quiz.jsx                # Scored quiz with animated reveal
│   ├── data/
│   │   └── algorithms.js           # All metadata, pseudocode, implementations, real-world usage
│   ├── lib/
│   │   ├── schedulers/             # Pure JS scheduler engines (one file per algorithm)
│   │   │   ├── fcfs.js
│   │   │   ├── sjf.js
│   │   │   ├── srtf.js
│   │   │   ├── roundRobin.js
│   │   │   ├── priority.js         # Both preemptive and non-preemptive variants
│   │   │   └── mlfq.js
│   │   └── metrics.js              # computeMetrics(), computeAverages()
│   └── store/
│       └── simulatorStore.js       # Zustand — processes, algorithm, gantt, metrics
├── tailwind.config.js              # Custom navy/blue design tokens
└── index.html
```

---

## What This Project Demonstrates

- **Algorithm implementation** — 6 CPU schedulers from scratch in pure JS with correct edge-case handling: idle gaps, preemption at every tick, MLFQ level demotion with configurable quanta
- **Custom data visualization** — Gantt chart built without a charting library: proportional div layout, real-time playback, hover tooltips, animated per-slot states
- **Design system architecture** — Full Tailwind token system with a coherent palette, custom shadows, background utilities, and keyframe animations
- **Advanced animation** — Framer Motion spring physics, `layoutId` shared transitions, `AnimatePresence` mount/unmount, scroll-triggered reveals, gesture interactions, magnetic buttons, 3D tilt
- **State management** — Zustand store coordinating process configuration, algorithm selection, simulation execution, and derived metrics
- **OS internals depth** — Linux CFS (vruntime, red-black tree, nice-to-weight mapping), Windows NT priority boosts, POSIX `SCHED_DEADLINE`, Rate Monotonic schedulability test, EDF optimality proof

---

*Portfolio project — built to demonstrate frontend engineering, algorithm implementation, and interactive educational tooling.*