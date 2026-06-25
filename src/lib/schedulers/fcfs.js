// First Come First Serve — non-preemptive, ordered by arrival time
export function fcfs(processes) {
  const procs = [...processes].sort((a, b) => a.arrival - b.arrival);
  const gantt = [];
  let time = 0;

  for (const p of procs) {
    if (time < p.arrival) {
      gantt.push({ pid: 'idle', label: 'IDLE', start: time, end: p.arrival });
      time = p.arrival;
    }
    gantt.push({ pid: p.pid, label: p.pid, start: time, end: time + p.burst, color: p.color });
    time += p.burst;
  }
  return gantt;
}
