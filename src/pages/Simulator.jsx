import { useState, useEffect, useRef } from 'react';
import { useSimulatorStore } from '../store/simulatorStore';
import { algorithms } from '../data/algorithms';
import ProcessTable from '../components/simulator/ProcessTable';
import GanttChart from '../components/simulator/GanttChart';
import MetricsPanel from '../components/simulator/MetricsPanel';

export default function Simulator() {
  const { algorithm, setAlgorithm, quantum, setQuantum, runSimulation, gantt, resetProcesses } = useSimulatorStore();
  const [animStep, setAnimStep] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animRef = useRef(null);

  const currentAlgo = algorithms.find(a => a.id === algorithm);
  const totalTime = gantt.length ? Math.max(...gantt.map(g => g.end)) : 0;

  const handleRun = () => {
    runSimulation();
    setAnimStep(null);
    setIsPlaying(false);
  };

  const handleAnimate = () => {
    if (!gantt.length) return;
    setAnimStep(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying) { clearInterval(animRef.current); return; }
    animRef.current = setInterval(() => {
      setAnimStep(prev => {
        if (prev >= totalTime) { setIsPlaying(false); return totalTime; }
        return prev + 1;
      });
    }, 200);
    return () => clearInterval(animRef.current);
  }, [isPlaying, totalTime]);

  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="section-label mb-1">Interactive</div>
          <h1 className="text-3xl font-bold font-mono text-blue-frost">Scheduler Simulator</h1>
          <p className="text-blue-ice/50 mt-1 text-sm">Configure processes, choose an algorithm, and watch the Gantt chart build in real time.</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left — Config panel */}
          <div className="xl:col-span-1 space-y-4">
            {/* Algorithm picker */}
            <div className="card p-4">
              <div className="section-label mb-3">Algorithm</div>
              <div className="grid grid-cols-2 gap-2">
                {algorithms.map(a => (
                  <button
                    key={a.id}
                    onClick={() => setAlgorithm(a.id)}
                    className={`px-3 py-2 rounded-lg text-left transition-all duration-150 border
                      ${algorithm === a.id
                        ? 'border-blue-accent/50 bg-blue-accent/10 text-blue-frost'
                        : 'border-navy-600/50 text-blue-ice/50 hover:border-blue-accent/30 hover:text-blue-ice'
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0"
                           style={{ backgroundColor: a.color, opacity: algorithm === a.id ? 1 : 0.4 }} />
                      <span className="text-xs font-mono font-semibold">{a.name}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quantum config */}
              {currentAlgo?.hasQuantum && (
                <div className="mt-4 pt-4 border-t border-navy-700/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-blue-mid/60">Time Quantum</span>
                    <span className="text-sm font-mono font-bold text-blue-frost">{quantum}</span>
                  </div>
                  <input
                    type="range" min="1" max="10" value={quantum}
                    onChange={e => setQuantum(Number(e.target.value))}
                    className="w-full accent-blue-accent"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-blue-mid/30 mt-1">
                    <span>1 (responsive)</span>
                    <span>10 (like FCFS)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Process table */}
            <ProcessTable showPriority={currentAlgo?.hasPriority} />

            {/* Actions */}
            <div className="flex gap-2">
              <button onClick={handleRun} className="btn-primary flex-1 font-mono">
                ▶ Run
              </button>
              <button onClick={resetProcesses} className="btn-ghost px-4 font-mono text-sm">
                Reset
              </button>
            </div>

            {/* Algorithm info card */}
            {currentAlgo && (
              <div className="card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentAlgo.color }} />
                  <span className="font-mono font-semibold text-blue-frost text-sm">{currentAlgo.fullName}</span>
                </div>
                <p className="text-xs text-blue-ice/50 mb-3 leading-relaxed">{currentAlgo.description}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className={`badge text-[10px] border
                    ${currentAlgo.type === 'Non-Preemptive' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : currentAlgo.type === 'Preemptive' ? 'bg-red-500/10 text-red-400 border-red-500/20'
                      : 'bg-purple-500/10 text-purple-400 border-purple-500/20'}`}>
                    {currentAlgo.type}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right — Results */}
          <div className="xl:col-span-2 space-y-4">
            {/* Animation controls */}
            {gantt.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAnimate}
                  className="btn-ghost text-xs font-mono px-3 py-1.5"
                  disabled={isPlaying}
                >
                  {isPlaying ? '⏸ Playing...' : '▶ Animate'}
                </button>
                {animStep !== null && (
                  <button
                    onClick={() => { setAnimStep(null); setIsPlaying(false); }}
                    className="btn-ghost text-xs font-mono px-3 py-1.5"
                  >
                    Show All
                  </button>
                )}
                {isPlaying && (
                  <button onClick={() => setIsPlaying(false)} className="btn-ghost text-xs font-mono px-3 py-1.5">
                    ⏹ Stop
                  </button>
                )}
                {animStep !== null && (
                  <span className="text-xs font-mono text-blue-mid/50">
                    t = {Math.min(animStep, totalTime)} / {totalTime}
                  </span>
                )}
              </div>
            )}

            <GanttChart gantt={gantt} animationStep={animStep} />
            <MetricsPanel />

            {/* Empty state */}
            {!gantt.length && (
              <div className="card p-12 text-center">
                <div className="text-4xl mb-4 opacity-20">◎</div>
                <div className="text-blue-mid/40 font-mono text-sm mb-1">No simulation yet</div>
                <div className="text-blue-mid/25 text-xs">Configure processes and click Run</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
