// Shortest Remaining Time First — preemptive SJF
export function srtf(processes) {
  const procs = processes.map(p => ({ ...p, remaining: p.burst }));
  const gantt = [];
  let time = 0;
  const done = new Set();
  const totalTime = processes.reduce((s, p) => s + p.burst, 0) + Math.max(...processes.map(p => p.arrival));

  while (done.size < procs.length && time <= totalTime) {
    const available = procs.filter(p => p.arrival <= time && !done.has(p.pid) && p.remaining > 0);
    if (!available.length) { time++; continue; }

    const shortest = available.sort((a, b) => a.remaining - b.remaining || a.arrival - b.arrival)[0];
    const last = gantt[gantt.length - 1];
    if (last && last.pid === shortest.pid) {
      last.end++;
    } else {
      gantt.push({ pid: shortest.pid, label: shortest.pid, start: time, end: time + 1, color: shortest.color });
    }
    shortest.remaining--;
    if (shortest.remaining === 0) done.add(shortest.pid);
    time++;
  }
  return gantt;
}
