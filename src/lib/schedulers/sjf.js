// Shortest Job First — non-preemptive
export function sjf(processes) {
  const procs = processes.map(p => ({ ...p }));
  const gantt = [];
  let time = 0;
  const done = new Set();

  while (done.size < procs.length) {
    const available = procs.filter(p => p.arrival <= time && !done.has(p.pid));
    if (!available.length) {
      const next = procs.filter(p => !done.has(p.pid)).sort((a, b) => a.arrival - b.arrival)[0];
      gantt.push({ pid: 'idle', label: 'IDLE', start: time, end: next.arrival });
      time = next.arrival;
      continue;
    }
    const shortest = available.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival)[0];
    gantt.push({ pid: shortest.pid, label: shortest.pid, start: time, end: time + shortest.burst, color: shortest.color });
    time += shortest.burst;
    done.add(shortest.pid);
  }
  return gantt;
}
