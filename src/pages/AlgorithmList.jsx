import { Link } from 'react-router-dom';
import { algorithms } from '../data/algorithms';
import { TypeBadge } from '../components/ui';

export default function AlgorithmList() {
  const nonPreemptive = algorithms.filter(a => a.type === 'Non-Preemptive');
  const preemptive = algorithms.filter(a => a.type === 'Preemptive');
  const adaptive = algorithms.filter(a => a.type === 'Adaptive');

  const groups = [
    { label: 'Non-Preemptive', color: 'emerald', algorithms: nonPreemptive },
    { label: 'Preemptive', color: 'red', algorithms: preemptive },
    { label: 'Adaptive', color: 'purple', algorithms: adaptive },
  ];

  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <div className="section-label mb-1">Reference</div>
          <h1 className="text-3xl font-bold font-mono text-blue-frost">All Algorithms</h1>
          <p className="text-blue-ice/50 mt-2 text-sm max-w-xl">
            Six foundational CPU scheduling algorithms with full explanations, pseudocode, implementations, and interactive simulation.
          </p>
        </div>

        {/* Comparison table */}
        <div className="card overflow-hidden mb-10">
          <div className="px-5 py-3 border-b border-navy-700/40">
            <span className="section-label">Quick Comparison</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono">
              <thead>
                <tr className="border-b border-navy-700/40">
                  {['Algorithm', 'Type', 'Starvation', 'Overhead', 'Optimal For', 'Time Complexity'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-blue-mid/50 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 'fcfs', starvation: '✗ No', overhead: '⬇ Very Low', optimal: 'Simple batch' },
                  { id: 'sjf', starvation: '⚠ Yes', overhead: '⬇ Low', optimal: 'Min avg wait' },
                  { id: 'srtf', starvation: '⚠ Yes', overhead: '⬆ High', optimal: 'Min avg wait (P)' },
                  { id: 'rr', starvation: '✗ No', overhead: '⬆ Medium', optimal: 'Time-sharing' },
                  { id: 'priority-np', starvation: '⚠ Yes', overhead: '⬇ Low', optimal: 'Priority tasks' },
                  { id: 'priority-p', starvation: '⚠ Yes', overhead: '⬆ High', optimal: 'Real-time' },
                  { id: 'mlfq', starvation: '⚠ Rare', overhead: '⬆ High', optimal: 'Mixed workloads' },
                ].map((row, i) => {
                  const a = algorithms.find(x => x.id === row.id);
                  return (
                    <tr key={row.id} className={`border-b border-navy-700/20 hover:bg-navy-800/20 transition-colors ${i % 2 === 0 ? '' : 'bg-navy-800/10'}`}>
                      <td className="px-4 py-3">
                        <Link to={`/algorithms/${row.id}`} className="flex items-center gap-2 hover:text-blue-mid transition-colors">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: a?.color }} />
                          <span className="text-blue-frost font-semibold">{a?.name}</span>
                        </Link>
                      </td>
                      <td className="px-4 py-3"><TypeBadge type={a?.type} /></td>
                      <td className={`px-4 py-3 text-xs ${row.starvation.includes('No') ? 'text-emerald-400' : 'text-amber-400'}`}>{row.starvation}</td>
                      <td className={`px-4 py-3 text-xs ${row.overhead.includes('Low') || row.overhead.includes('Very') ? 'text-emerald-400' : 'text-amber-400'}`}>{row.overhead}</td>
                      <td className="px-4 py-3 text-blue-ice/50 text-xs">{row.optimal}</td>
                      <td className="px-4 py-3 text-blue-mid/60 text-xs">{a?.timeComplexity}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Grouped cards */}
        {groups.filter(g => g.algorithms.length).map(group => (
          <div key={group.label} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-px flex-1 bg-${group.color}-500/20`} />
              <span className={`text-xs font-mono font-bold text-${group.color}-400 uppercase tracking-widest px-2`}>
                {group.label}
              </span>
              <div className={`h-px flex-1 bg-${group.color}-500/20`} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.algorithms.map(algo => (
                <Link key={algo.id} to={`/algorithms/${algo.id}`} className="card card-hover p-5 group">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-mono font-bold text-blue-frost text-lg group-hover:text-blue-mid transition-colors">
                        {algo.name}
                      </div>
                      <div className="text-[11px] text-blue-ice/40 mt-0.5">{algo.fullName}</div>
                    </div>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: algo.color, boxShadow: `0 0 8px ${algo.color}50` }} />
                  </div>
                  <p className="text-xs text-blue-ice/50 leading-relaxed line-clamp-3 mb-4">{algo.description}</p>
                  <div className="text-xs font-mono text-blue-accent/60 group-hover:text-blue-mid transition-colors">
                    View details →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
