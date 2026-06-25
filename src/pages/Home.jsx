import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { algorithms } from '../data/algorithms';

const DEMO_PROCESSES = [
  { pid: 'P1', color: '#3B82F6', burst: 5, x: 0 },
  { pid: 'P2', color: '#8B5CF6', burst: 3, x: 0 },
  { pid: 'P3', color: '#06B6D4', burst: 7, x: 0 },
  { pid: 'P4', color: '#10B981', burst: 2, x: 0 },
];

function CPUHero() {
  const [tick, setTick] = useState(0);
  const [active, setActive] = useState(0);
  const [queue, setQueue] = useState([0, 1, 2, 3]);

  useEffect(() => {
    const id = setInterval(() => {
      setTick(t => t + 1);
      setActive(a => (a + 1) % 4);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto py-12">
      {/* CPU Core */}
      <div className="flex items-center justify-center gap-6">
        {/* Ready Queue */}
        <div className="flex flex-col gap-2">
          <div className="text-[10px] font-mono text-blue-mid/40 text-center mb-1">READY QUEUE</div>
          {DEMO_PROCESSES.map((p, i) => (
            <div
              key={p.pid}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-500"
              style={{
                backgroundColor: i === 0 ? `${p.color}22` : '#0A0F1E',
                borderColor: i === 0 ? `${p.color}60` : '#1A3A6B55',
                transform: i === 0 ? 'translateX(8px)' : 'translateX(0)',
                opacity: 1 - i * 0.2,
              }}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-xs font-mono text-blue-frost">{DEMO_PROCESSES[(active + i) % 4].pid}</span>
            </div>
          ))}
        </div>

        {/* Arrow */}
        <div className="text-blue-mid/30 text-xl">→</div>

        {/* CPU */}
        <div className="relative">
          <div className="w-28 h-28 rounded-2xl border-2 border-blue-accent/50 bg-navy-800
                          flex flex-col items-center justify-center gap-1
                          shadow-blue-glow animate-glow-pulse">
            <div className="text-[9px] font-mono text-blue-mid/50 uppercase tracking-widest">CPU</div>
            <div
              className="text-lg font-mono font-bold transition-all duration-300"
              style={{ color: DEMO_PROCESSES[active % 4].color }}
            >
              {DEMO_PROCESSES[active % 4].pid}
            </div>
            <div className="flex gap-1 mt-1">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-accent/60 animate-pulse"
                     style={{ animationDelay: `${i * 200}ms` }} />
              ))}
            </div>
          </div>
          {/* Glow ring */}
          <div className="absolute inset-0 rounded-2xl border border-blue-accent/20 scale-110 animate-ping opacity-20 pointer-events-none" />
        </div>

        {/* Arrow */}
        <div className="text-blue-mid/30 text-xl">→</div>

        {/* Completed */}
        <div className="flex flex-col gap-2">
          <div className="text-[10px] font-mono text-blue-mid/40 text-center mb-1">COMPLETED</div>
          {[...Array(4)].map((_, i) => {
            const p = DEMO_PROCESSES[(active - 1 - i + 4) % 4];
            return (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-navy-600/30 bg-navy-800/30"
                style={{ opacity: 0.6 - i * 0.12 }}
              >
                <div className="w-2 h-2 rounded-full opacity-50" style={{ backgroundColor: p.color }} />
                <span className="text-xs font-mono text-blue-ice/40 line-through">{p.pid}</span>
                <span className="text-[10px] text-emerald-500/60">✓</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline bar */}
      <div className="mt-8 h-2 bg-navy-800 rounded-full overflow-hidden border border-navy-700/50">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${((tick % 20) / 20) * 100}%`,
            background: `linear-gradient(90deg, #2563EB, ${DEMO_PROCESSES[active % 4].color})`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1 text-[9px] font-mono text-blue-mid/30">
        <span>t=0</span>
        <span>time →</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-grid-navy bg-grid bg-navy-900">
      {/* Glow at top */}
      <div className="absolute inset-x-0 top-0 h-96 bg-glow-blue pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-6">
          {/* <div className="inline-flex items-center gap-2 bg-blue-accent/10 border border-blue-accent/20
                          px-4 py-1.5 rounded-full mb-6">
            <div className="glow-dot" />
            <span className="text-xs font-mono text-blue-mid">Interactive CPU Scheduling Encyclopedia</span>
          </div> */}
          <h1 className="text-5xl md:text-7xl font-bold font-mono mb-4 leading-none">
            <span className="text-blue-frost">Sched</span>
            <span className="text-blue-accent">OS</span>
          </h1>
          <p className="text-blue-ice/60 text-lg max-w-xl mx-auto">
            Every CPU scheduling algorithm, explained visually — from FCFS to MLFQ.
            Simulate, compare, understand.
          </p>
        </div>

        <CPUHero />

        <div className="flex gap-4 justify-center mb-20">
          <Link to="/simulator" className="btn-primary text-base px-6 py-3 font-mono">
            ▶ Open Simulator
          </Link>
          <Link to="/concepts" className="btn-ghost text-base px-6 py-3 font-mono">
            Learn Fundamentals
          </Link>
        </div>

        {/* Algorithm grid */}
        <div className="mb-6">
          <div className="section-label mb-4 text-center">All Algorithms</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {algorithms.map(algo => (
              <Link
                key={algo.id}
                to={`/algorithms/${algo.id}`}
                className="card card-hover p-5 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-lg font-mono font-bold text-blue-frost group-hover:text-blue-mid transition-colors">
                      {algo.name}
                    </div>
                    <div className="text-xs text-blue-ice/40 mt-0.5">{algo.fullName}</div>
                  </div>
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0 mt-1"
                    style={{ backgroundColor: algo.color, boxShadow: `0 0 8px ${algo.color}60` }}
                  />
                </div>
                <p className="text-xs text-blue-ice/50 line-clamp-2 mb-3">{algo.description}</p>
                <div className="flex items-center gap-2">
                  <span className={`badge text-[10px] border
                    ${algo.type === 'Non-Preemptive' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : algo.type === 'Preemptive' ? 'bg-red-500/10 text-red-400 border-red-500/20'
                      : 'bg-purple-500/10 text-purple-400 border-purple-500/20'}`}>
                    {algo.type}
                  </span>
                  <span className="badge text-[10px] bg-blue-accent/10 text-blue-mid border-blue-accent/20">
                    O(n)
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
          {[
            { icon: '◎', title: 'Deep Concepts', desc: 'PCB, schedulers types, scheduling criteria, preemption — everything from scratch.', link: '/concepts' },
            { icon: '▶', title: 'Live Simulator', desc: 'Add processes, pick an algorithm, watch the Gantt chart animate step by step.', link: '/simulator' },
            { icon: '⬡', title: 'Architecture', desc: 'How Linux CFS, Windows NT, and RTOS schedulers work under the hood.', link: '/architecture' },
          ].map(f => (
            <Link key={f.title} to={f.link} className="card card-hover p-5 group">
              <div className="text-2xl mb-3 text-blue-mid/60 group-hover:text-blue-mid transition-colors">{f.icon}</div>
              <div className="font-semibold text-blue-frost mb-1">{f.title}</div>
              <div className="text-xs text-blue-ice/50">{f.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
