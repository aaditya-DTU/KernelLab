// Round Robin — preemptive with configurable time quantum
export function roundRobin(processes, quantum = 2) {
  const procs = processes.map(p => ({ ...p, remaining: p.burst }));
  const gantt = [];
  let time = 0;
  const queue = [];
  const sorted = [...procs].sort((a, b) => a.arrival - b.arrival);
  let idx = 0;

  while (true) {
    while (idx < sorted.length && sorted[idx].arrival <= time) {
      queue.push(sorted[idx]);
      idx++;
    }
    if (!queue.length) {
      if (idx >= sorted.length) break;
      time = sorted[idx].arrival;
      continue;
    }
    const p = queue.shift();
    const execTime = Math.min(quantum, p.remaining);
    gantt.push({ pid: p.pid, label: p.pid, start: time, end: time + execTime, color: p.color });
    time += execTime;
    p.remaining -= execTime;

    // Enqueue newly arrived processes before re-queuing current if preempted
    while (idx < sorted.length && sorted[idx].arrival <= time) {
      queue.push(sorted[idx]);
      idx++;
    }
    if (p.remaining > 0) queue.push(p);
  }
  return gantt;
}
