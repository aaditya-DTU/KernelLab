import { useSimulatorStore } from '../../store/simulatorStore';

export default function ProcessTable({ showPriority = false }) {
  const { processes, addProcess, removeProcess, updateProcess } = useSimulatorStore();

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-navy-700/40">
        <span className="section-label">Processes</span>
        <button onClick={addProcess} className="btn-primary py-1.5 px-3 text-xs">
          + Add Process
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700/40">
              <th className="text-left px-4 py-2.5 text-xs font-mono font-semibold text-blue-mid/50 uppercase tracking-wide">PID</th>
              <th className="text-left px-4 py-2.5 text-xs font-mono font-semibold text-blue-mid/50 uppercase tracking-wide">Arrival</th>
              <th className="text-left px-4 py-2.5 text-xs font-mono font-semibold text-blue-mid/50 uppercase tracking-wide">Burst</th>
              {showPriority && (
                <th className="text-left px-4 py-2.5 text-xs font-mono font-semibold text-blue-mid/50 uppercase tracking-wide">
                  Priority <span className="text-[10px] normal-case text-blue-mid/30">(lower=higher)</span>
                </th>
              )}
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {processes.map((p, idx) => (
              <tr key={p.pid} className={`border-b border-navy-700/20 ${idx % 2 === 0 ? '' : 'bg-navy-800/20'} hover:bg-navy-700/10 transition-colors`}>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                    <span className="font-mono text-sm font-semibold text-blue-frost">{p.pid}</span>
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <input
                    type="number" min="0" max="99"
                    value={p.arrival}
                    onChange={e => updateProcess(p.pid, 'arrival', e.target.value)}
                    className="w-16 bg-navy-700/50 border border-navy-600/60 rounded-md px-2 py-1
                               text-sm font-mono text-blue-frost text-center
                               focus:outline-none focus:border-blue-accent/60 transition-colors"
                  />
                </td>
                <td className="px-4 py-2.5">
                  <input
                    type="number" min="1" max="99"
                    value={p.burst}
                    onChange={e => updateProcess(p.pid, 'burst', e.target.value)}
                    className="w-16 bg-navy-700/50 border border-navy-600/60 rounded-md px-2 py-1
                               text-sm font-mono text-blue-frost text-center
                               focus:outline-none focus:border-blue-accent/60 transition-colors"
                  />
                </td>
                {showPriority && (
                  <td className="px-4 py-2.5">
                    <input
                      type="number" min="1" max="10"
                      value={p.priority}
                      onChange={e => updateProcess(p.pid, 'priority', e.target.value)}
                      className="w-16 bg-navy-700/50 border border-navy-600/60 rounded-md px-2 py-1
                                 text-sm font-mono text-blue-frost text-center
                                 focus:outline-none focus:border-blue-accent/60 transition-colors"
                    />
                  </td>
                )}
                <td className="px-4 py-2.5">
                  {processes.length > 1 && (
                    <button
                      onClick={() => removeProcess(p.pid)}
                      className="text-blue-mid/20 hover:text-red-400/60 transition-colors font-mono text-sm"
                    >
                      ×
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
