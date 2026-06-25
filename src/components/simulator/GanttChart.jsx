import { useState, useEffect, useRef } from 'react';

export default function GanttChart({ gantt, animationStep = null }) {
  const [hoveredSlot, setHoveredSlot] = useState(null);

  if (!gantt || !gantt.length) return (
    <div className="card p-8 text-center">
      <div className="text-blue-mid/30 font-mono text-sm">
        ▶ Run simulation to generate Gantt chart
      </div>
    </div>
  );

  const totalTime = Math.max(...gantt.map(g => g.end));

  return (
    <div className="card p-5 overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <span className="section-label">Gantt Chart</span>
        <span className="text-xs font-mono text-blue-mid/40">
          Total: {totalTime} units • {gantt.filter(g => g.pid !== 'idle').length} slots
        </span>
      </div>

      {/* Process Lane Labels */}
      <div className="min-w-max">
        {/* Timeline bar */}
        <div className="flex gap-0.5 mb-1">
          {gantt.map((slot, i) => {
            const width = ((slot.end - slot.start) / totalTime) * 100;
            const isVisible = animationStep === null || slot.start < animationStep;
            const isCurrent = animationStep !== null && slot.start <= animationStep && slot.end > animationStep;
            const isIdle = slot.pid === 'idle';

            return (
              <div
                key={i}
                className={`relative flex-shrink-0 h-12 rounded-md flex items-center justify-center
                            cursor-pointer transition-all duration-200 group
                            ${isIdle
                              ? 'bg-navy-700/50 border border-navy-600/40'
                              : `border ${isCurrent ? 'ring-2 ring-white/30 scale-y-110' : ''}`
                            }
                            ${!isVisible ? 'opacity-20' : 'opacity-100'}`}
                style={{
                  width: `${Math.max(width, 3)}%`,
                  backgroundColor: isIdle ? undefined : `${slot.color}22`,
                  borderColor: isIdle ? undefined : `${slot.color}55`,
                  boxShadow: isCurrent ? `0 0 12px ${slot.color}44` : undefined,
                }}
                onMouseEnter={() => setHoveredSlot(i)}
                onMouseLeave={() => setHoveredSlot(null)}
              >
                {/* Tooltip */}
                {hoveredSlot === i && (
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20
                                  bg-navy-950 border border-navy-600 rounded-lg px-3 py-2 shadow-xl
                                  text-xs font-mono whitespace-nowrap pointer-events-none">
                    <div className="text-blue-frost font-bold">{slot.pid}</div>
                    <div className="text-blue-mid/60">{slot.start} → {slot.end}</div>
                    <div className="text-blue-mid/40">duration: {slot.end - slot.start}</div>
                    {slot.level !== undefined && (
                      <div className="text-purple-400/70">Queue level: {slot.level}</div>
                    )}
                  </div>
                )}

                <span className="text-xs font-mono font-bold truncate px-1"
                      style={{ color: isIdle ? '#4B5563' : slot.color }}>
                  {slot.end - slot.start > totalTime * 0.04 ? slot.pid : ''}
                </span>
              </div>
            );
          })}
        </div>

        {/* Time axis */}
        <div className="flex gap-0.5 mt-1">
          {gantt.map((slot, i) => {
            const width = ((slot.end - slot.start) / totalTime) * 100;
            return (
              <div key={i} className="flex-shrink-0 relative" style={{ width: `${Math.max(width, 3)}%` }}>
                <div className="absolute left-0 -top-0.5 h-2 w-px bg-navy-600" />
                <div className="text-[9px] font-mono text-blue-mid/40 absolute left-0 top-2 -translate-x-1/2">
                  {slot.start}
                </div>
                {i === gantt.length - 1 && (
                  <>
                    <div className="absolute right-0 -top-0.5 h-2 w-px bg-navy-600" />
                    <div className="text-[9px] font-mono text-blue-mid/40 absolute right-0 top-2 translate-x-1/2">
                      {slot.end}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-navy-700/40">
          {[...new Set(gantt.filter(g => g.pid !== 'idle').map(g => g.pid))].map(pid => {
            const slot = gantt.find(g => g.pid === pid);
            return (
              <div key={pid} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: slot.color + '88', border: `1px solid ${slot.color}55` }} />
                <span className="text-xs font-mono text-blue-ice/60">{pid}</span>
              </div>
            );
          })}
          {gantt.some(g => g.pid === 'idle') && (
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-navy-700/50 border border-navy-600/40" />
              <span className="text-xs font-mono text-blue-ice/40">Idle</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
