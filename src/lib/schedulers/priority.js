// Priority Scheduling — lower number = higher priority
export function priorityNonPreemptive(processes) {
  const procs = [...processes];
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
    const highest = available.sort((a, b) => a.priority - b.priority || a.arrival - b.arrival)[0];
    gantt.push({ pid: highest.pid, label: highest.pid, start: time, end: time + highest.burst, color: highest.color });
    time += highest.burst;
    done.add(highest.pid);
  }
  return gantt;
}

export function priorityPreemptive(processes) {
  const procs = processes.map(p => ({ ...p, remaining: p.burst }));
  const gantt = [];
  let time = 0;
  const done = new Set();
  const maxTime = processes.reduce((s, p) => s + p.burst, 0) + Math.max(...processes.map(p => p.arrival)) + 1;

  while (done.size < procs.length && time < maxTime) {
    const available = procs.filter(p => p.arrival <= time && !done.has(p.pid) && p.remaining > 0);
    if (!available.length) { time++; continue; }

    const highest = available.sort((a, b) => a.priority - b.priority || a.arrival - b.arrival)[0];
    const last = gantt[gantt.length - 1];
    if (last && last.pid === highest.pid) last.end++;
    else gantt.push({ pid: highest.pid, label: highest.pid, start: time, end: time + 1, color: highest.color });

    highest.remaining--;
    if (highest.remaining === 0) done.add(highest.pid);
    time++;
  }
  return gantt;
}
