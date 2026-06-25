import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { algorithms, getAlgorithm } from '../data/algorithms';
import { Badge, TypeBadge, CodeBlock, Tabs } from '../components/ui';
import { useSimulatorStore } from '../store/simulatorStore';

export default function AlgorithmDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const algo = getAlgorithm(id);
  const { setAlgorithm } = useSimulatorStore();

  if (!algo) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-blue-mid/40 font-mono">Algorithm not found</div>
    </div>
  );

  const idx = algorithms.findIndex(a => a.id === id);
  const prev = algorithms[idx - 1];
  const next = algorithms[idx + 1];

  const handleTryIt = () => {
    setAlgorithm(id);
    navigate('/simulator');
  };

  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-blue-mid/40 mb-6">
          <Link to="/algorithms" className="hover:text-blue-mid transition-colors">Algorithms</Link>
          <span>/</span>
          <span className="text-blue-frost">{algo.name}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold font-mono text-blue-frost">{algo.name}</h1>
              <div className="text-blue-ice/50 text-lg mt-1">{algo.fullName}</div>
            </div>
            <div className="w-4 h-4 rounded-full flex-shrink-0 mt-2"
                 style={{ backgroundColor: algo.color, boxShadow: `0 0 16px ${algo.color}80` }} />
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <TypeBadge type={algo.type} />
            <Badge variant="blue">Time: {algo.timeComplexity}</Badge>
            <Badge variant="blue">Space: {algo.spaceComplexity}</Badge>
            {algo.hasQuantum && <Badge variant="purple">Configurable Quantum</Badge>}
            {algo.hasPriority && <Badge variant="amber">Priority-Based</Badge>}
          </div>
          <p className="text-blue-ice/70 leading-relaxed max-w-2xl">{algo.description}</p>
        </div>

        {/* Try it button */}
        <div className="flex gap-3 mb-10">
          <button onClick={handleTryIt} className="btn-primary font-mono">
            ▶ Try in Simulator
          </button>
          <Link to="/algorithms" className="btn-ghost font-mono text-sm">
            ← All Algorithms
          </Link>
        </div>

        <div className="space-y-8">
          {/* How it works */}
          <section className="card p-6">
            <h2 className="text-lg font-bold font-mono text-blue-frost mb-4">How It Works</h2>
            <div className="space-y-3">
              {algo.howItWorks.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-accent/20 border border-blue-accent/30
                                  flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-mono font-bold text-blue-mid">{i + 1}</span>
                  </div>
                  <p className="text-blue-ice/70 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card p-5">
              <h3 className="text-sm font-mono font-bold text-emerald-400 mb-3">✓ Advantages</h3>
              <ul className="space-y-2">
                {algo.pros.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-blue-ice/60">
                    <span className="text-emerald-500/50 mt-0.5 flex-shrink-0">•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-5">
              <h3 className="text-sm font-mono font-bold text-red-400 mb-3">✗ Disadvantages</h3>
              <ul className="space-y-2">
                {algo.cons.map((c, i) => (
                  <li key={i} className="flex gap-2 text-sm text-blue-ice/60">
                    <span className="text-red-500/50 mt-0.5 flex-shrink-0">•</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pseudocode */}
          <section className="card p-6">
            <h2 className="text-lg font-bold font-mono text-blue-frost mb-4">Pseudocode</h2>
            <CodeBlock code={algo.pseudocode} language="text" />
          </section>

          {/* Implementation */}
          <section className="card p-6">
            <h2 className="text-lg font-bold font-mono text-blue-frost mb-4">Implementation</h2>
            <Tabs tabs={['javascript', 'python', 'c']}>
              {(lang) => <CodeBlock key={lang} code={algo.implementation[lang]} language={lang === 'c' ? 'c' : lang} />}
            </Tabs>
          </section>

          {/* Real-world usage */}
          <section className="card p-6">
            <h2 className="text-lg font-bold font-mono text-blue-frost mb-4">Real-World Usage</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {algo.realWorld.map((r, i) => (
                <div key={i} className="flex gap-3 p-3 bg-navy-900/60 rounded-lg border border-navy-700/30">
                  <span className="text-blue-accent/60 flex-shrink-0">◎</span>
                  <span className="text-sm text-blue-ice/60">{r}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Prev / Next */}
        <div className="flex justify-between mt-10 pt-6 border-t border-navy-700/40">
          {prev ? (
            <Link to={`/algorithms/${prev.id}`} className="btn-ghost font-mono text-sm flex items-center gap-2">
              ← {prev.name}
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/algorithms/${next.id}`} className="btn-ghost font-mono text-sm flex items-center gap-2">
              {next.name} →
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
