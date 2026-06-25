import { useSimulatorStore } from '../../store/simulatorStore';
import { MetricCard } from '../ui';

export default function MetricsPanel() {
  const { metrics, averages } = useSimulatorStore();

  if (!metrics.length) return null;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Summary averages */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <MetricCard label="Avg Waiting" value={averages.avgWaiting} unit="ms" />
        <MetricCard label="Avg Turnaround" value={averages.avgTurnaround} unit="ms" />
        <MetricCard label="Avg Response" value={averages.avgResponse} unit="ms" />
        <MetricCard label="CPU Utilization" value={averages.cpuUtilization} unit="%" />
        <MetricCard label="Throughput" value={averages.throughput} unit="p/u" />
      </div>

      {/* Per-process breakdown */}
      <div className="card overflow-hidden">
        <div className="px-4 py-3 border-b border-navy-700/40">
          <span className="section-label">Per-Process Breakdown</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead>
              <tr className="border-b border-navy-700/40">
                {['PID', 'Arrival', 'Burst', 'Completion', 'Turnaround', 'Waiting', 'Response'].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold text-blue-mid/50 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.map((m, i) => (
                <tr key={m.pid} className={`border-b border-navy-700/20 ${i % 2 === 0 ? '' : 'bg-navy-800/20'}`}>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                      <span className="text-blue-frost font-semibold">{m.pid}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-blue-ice/60">{m.arrival}</td>
                  <td className="px-4 py-2.5 text-blue-ice/60">{m.burst}</td>
                  <td className="px-4 py-2.5 text-blue-ice/70">{m.completionTime}</td>
                  <td className="px-4 py-2.5">
                    <span className="bg-blue-accent/10 text-blue-mid px-2 py-0.5 rounded text-xs">
                      {m.turnaroundTime}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded text-xs">
                      {m.waitingTime}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-xs">
                      {m.responseTime}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
