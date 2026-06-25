import { create } from 'zustand';
import { DEFAULT_PROCESSES, PROCESS_COLORS } from '../data/algorithms';
import { fcfs } from '../lib/schedulers/fcfs';
import { sjf } from '../lib/schedulers/sjf';
import { srtf } from '../lib/schedulers/srtf';
import { roundRobin } from '../lib/schedulers/roundRobin';
import { priorityNonPreemptive, priorityPreemptive } from '../lib/schedulers/priority';
import { mlfq } from '../lib/schedulers/mlfq';
import { computeMetrics, computeAverages } from '../lib/metrics';

const SCHEDULERS = {
  fcfs: (procs) => fcfs(procs),
  sjf: (procs) => sjf(procs),
  srtf: (procs) => srtf(procs),
  rr: (procs, q) => roundRobin(procs, q),
  'priority-np': (procs) => priorityNonPreemptive(procs),
  'priority-p': (procs) => priorityPreemptive(procs),
  mlfq: (procs, q) => mlfq(procs, [q, q * 2, q * 4]),
};

let pidCounter = 5;

export const useSimulatorStore = create((set, get) => ({
  processes: DEFAULT_PROCESSES,
  algorithm: 'fcfs',
  quantum: 2,
  gantt: [],
  metrics: [],
  averages: {},
  isRunning: false,
  animationStep: 0,
  animationTimer: null,

  setAlgorithm: (id) => set({ algorithm: id, gantt: [], metrics: [], averages: {}, animationStep: 0 }),
  setQuantum: (q) => set({ quantum: q }),

  addProcess: () => {
    const { processes } = get();
    const pid = `P${pidCounter++}`;
    const color = PROCESS_COLORS[(processes.length) % PROCESS_COLORS.length];
    set({
      processes: [
        ...processes,
        { pid, arrival: 0, burst: 4, priority: 1, color },
      ],
    });
  },

  removeProcess: (pid) =>
    set(s => ({ processes: s.processes.filter(p => p.pid !== pid) })),

  updateProcess: (pid, field, value) =>
    set(s => ({
      processes: s.processes.map(p =>
        p.pid === pid ? { ...p, [field]: Number(value) } : p
      ),
    })),

  runSimulation: () => {
    const { processes, algorithm, quantum } = get();
    if (!processes.length) return;
    try {
      const gantt = SCHEDULERS[algorithm](processes, quantum);
      const metrics = computeMetrics(processes, gantt);
      const averages = computeAverages(metrics);
      set({ gantt, metrics, averages, animationStep: 0 });
    } catch (e) {
      console.error('Simulation error:', e);
    }
  },

  setAnimationStep: (step) => set({ animationStep: step }),

  resetProcesses: () => {
    pidCounter = 5;
    set({ processes: DEFAULT_PROCESSES, gantt: [], metrics: [], averages: {}, animationStep: 0 });
  },
}));
