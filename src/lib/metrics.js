// Calculate scheduling metrics from gantt chart output
export function computeMetrics(processes, gantt) {
  return processes.map(p => {
    const slots = gantt.filter(g => g.pid === p.pid);
    if (!slots.length) return null;

    const firstStart = slots[0].start;
    const completionTime = slots[slots.length - 1].end;
    const turnaroundTime = completionTime - p.arrival;
    const waitingTime = turnaroundTime - p.burst;
    const responseTime = firstStart - p.arrival;

    return {
      pid: p.pid,
      arrival: p.arrival,
      burst: p.burst,
      priority: p.priority,
      completionTime,
      turnaroundTime,
      waitingTime,
      responseTime,
      color: p.color,
    };
  }).filter(Boolean);
}

export function computeAverages(metrics) {
  if (!metrics.length) return {};
  const avg = key => (metrics.reduce((s, m) => s + m[key], 0) / metrics.length).toFixed(2);
  const totalTime = Math.max(...metrics.map(m => m.completionTime));
  const totalBurst = metrics.reduce((s, m) => s + m.burst, 0);

  return {
    avgWaiting: avg('waitingTime'),
    avgTurnaround: avg('turnaroundTime'),
    avgResponse: avg('responseTime'),
    cpuUtilization: ((totalBurst / totalTime) * 100).toFixed(1),
    throughput: (metrics.length / totalTime).toFixed(3),
  };
}
