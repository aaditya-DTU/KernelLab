// Multilevel Feedback Queue — 3 levels with decreasing time quanta
export function mlfq(processes, quantums = [4, 8, 16]) {
  const procs = processes.map(p => ({ ...p, remaining: p.burst, level: 0 }));
  const queues = [[], [], []];
  const gantt = [];
  let time = 0;
  const done = new Set();
  const sorted = [...procs].sort((a, b) => a.arrival - b.arrival);
  let idx = 0;

  const enqueueArrivals = () => {
    while (idx < sorted.length && sorted[idx].arrival <= time) {
      queues[0].push(sorted[idx]);
      idx++;
    }
  };

  enqueueArrivals();

  while (done.size < procs.length) {
    let ran = false;
    for (let lvl = 0; lvl < queues.length; lvl++) {
      if (!queues[lvl].length) continue;
      const p = queues[lvl].shift();
      const q = quantums[lvl];
      const execTime = Math.min(q, p.remaining);

      gantt.push({ pid: p.pid, label: p.pid, start: time, end: time + execTime, color: p.color, level: lvl });
      time += execTime;
      p.remaining -= execTime;

      enqueueArrivals();

      if (p.remaining > 0) {
        p.level = Math.min(lvl + 1, queues.length - 1);
        queues[p.level].push(p);
      } else {
        done.add(p.pid);
      }
      ran = true;
      break;
    }

    if (!ran) {
      if (idx < sorted.length) {
        gantt.push({ pid: 'idle', label: 'IDLE', start: time, end: sorted[idx].arrival });
        time = sorted[idx].arrival;
        enqueueArrivals();
      } else break;
    }
  }
  return gantt;
}
