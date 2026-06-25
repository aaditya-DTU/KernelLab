import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

const darkTheme = {
  'code[class*="language-"]': { color: '#93C5FD', background: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem' },
  'pre[class*="language-"]': { color: '#93C5FD', background: '#04080F', padding: '1rem', borderRadius: '0.5rem', overflow: 'auto' },
  keyword: { color: '#60A5FA' },
  string: { color: '#34D399' },
  comment: { color: '#4B5563', fontStyle: 'italic' },
  function: { color: '#A78BFA' },
  number: { color: '#F9A8D4' },
  operator: { color: '#BAE6FD' },
  punctuation: { color: '#6B7280' },
  'class-name': { color: '#67E8F9' },
  builtin: { color: '#A78BFA' },
  boolean: { color: '#60A5FA' },
};

export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-navy-700 text-blue-ice border-navy-600/50',
    blue: 'bg-blue-accent/15 text-blue-mid border-blue-accent/30',
    green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    pink: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
    cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    red: 'bg-red-500/15 text-red-400 border-red-500/30',
  };
  return (
    <span className={`badge border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function TypeBadge({ type }) {
  const map = {
    'Non-Preemptive': 'green',
    'Preemptive': 'red',
    'Adaptive': 'purple',
  };
  return <Badge variant={map[type] || 'default'}>{type}</Badge>;
}

export function CodeBlock({ code, language = 'javascript' }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden border border-navy-600/40">
      <div className="flex items-center justify-between bg-navy-950 px-4 py-2 border-b border-navy-700/50">
        <span className="text-xs font-mono text-blue-mid/50">{language}</span>
        <button
          onClick={copy}
          className="text-xs font-mono text-blue-mid/40 hover:text-blue-mid transition-colors px-2 py-0.5 rounded border border-transparent hover:border-navy-600"
        >
          {copied ? '✓ copied' : 'copy'}
        </button>
      </div>
      <SyntaxHighlighter language={language} style={darkTheme} customStyle={{ margin: 0, borderRadius: 0 }}>
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export function MetricCard({ label, value, unit = '', description = '' }) {
  return (
    <div className="card p-4 text-center group hover:border-blue-accent/30 transition-all duration-200">
      <div className="text-2xl font-mono font-bold text-blue-frost mb-1">
        {value}<span className="text-sm text-blue-mid/60 ml-1">{unit}</span>
      </div>
      <div className="text-xs font-mono text-blue-mid/60 uppercase tracking-wider">{label}</div>
      {description && <div className="text-xs text-blue-ice/40 mt-1">{description}</div>}
    </div>
  );
}

export function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      {eyebrow && <div className="section-label mb-2">{eyebrow}</div>}
      <h2 className="text-2xl font-bold text-blue-frost mb-2">{title}</h2>
      {description && <p className="text-blue-ice/60 max-w-2xl">{description}</p>}
    </div>
  );
}

export function Tabs({ tabs, children }) {
  const [active, setActive] = useState(tabs[0]);
  return (
    <div>
      <div className="flex gap-1 mb-4 bg-navy-950 p-1 rounded-lg border border-navy-700/50 w-fit">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-4 py-1.5 rounded-md text-sm font-mono font-medium transition-all duration-150
              ${active === tab
                ? 'bg-blue-accent/20 text-blue-frost border border-blue-accent/30'
                : 'text-blue-ice/40 hover:text-blue-ice/70'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {typeof children === 'function' ? children(active) : children}
    </div>
  );
}
