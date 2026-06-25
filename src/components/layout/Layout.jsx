import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home', icon: '⬡', section: null },
  { path: '/concepts', label: 'Fundamentals', icon: '◈', section: 'Learn' },
  { path: '/algorithms', label: 'Algorithms', icon: '◎', section: 'Learn' },
  { path: '/simulator', label: 'Simulator', icon: '▶', section: 'Practice' },
  { path: '/architecture', label: 'Architecture', icon: '⬡', section: 'Practice' },
  { path: '/implementation', label: 'Implementation', icon: '</>', section: 'Practice' },
  { path: '/real-world', label: 'Real World', icon: '◉', section: 'Explore' },
  { path: '/quiz', label: 'Quiz', icon: '?', section: 'Explore' },
];

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const sections = [...new Set(navItems.map(n => n.section).filter(Boolean))];

  return (
    <div className="flex min-h-screen bg-navy-900">
      {/* Sidebar */}
      <aside
        className={`${collapsed ? 'w-16' : 'w-60'} flex-shrink-0 bg-navy-950 border-r border-navy-700/50
                    flex flex-col transition-all duration-300 sticky top-0 h-screen overflow-hidden`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-navy-700/50">
          <div className="w-8 h-8 rounded-lg bg-blue-accent/20 border border-blue-accent/40 flex items-center justify-center flex-shrink-0">
            <span className="text-blue-mid text-sm font-mono font-bold">OS</span>
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <div className="text-blue-frost font-bold font-mono text-sm leading-none">KernalLab</div>
              <div className="text-blue-mid/50 text-xs mt-0.5">CPU Scheduling</div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(c => !c)}
            className="ml-auto text-navy-600 hover:text-blue-mid transition-colors p-1 rounded"
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {/* Home */}
          <NavItem item={navItems[0]} collapsed={collapsed} active={location.pathname === '/'} />

          {sections.map(section => (
            <div key={section} className="mt-5">
              {!collapsed && (
                <div className="px-3 mb-2 text-[10px] font-mono font-semibold text-blue-mid/40 uppercase tracking-widest">
                  {section}
                </div>
              )}
              {navItems.filter(n => n.section === section).map(item => (
                <NavItem
                  key={item.path}
                  item={item}
                  collapsed={collapsed}
                  active={location.pathname === item.path || location.pathname.startsWith(item.path + '/')}
                />
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-navy-700/50">
          {!collapsed ? (
            <div className="text-[10px] font-mono text-blue-mid/30 text-center">
              All algorithms and concepts are implemented in JavaScript and run in the browser. No data is sent to any server.
            </div>
          ) : (
            <div className="w-2 h-2 rounded-full bg-blue-accent/40 mx-auto animate-pulse" />
          )}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

function NavItem({ item, collapsed, active }) {
  return (
    <Link
      to={item.path}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-all duration-200 group
        ${active
          ? 'bg-blue-accent/15 text-blue-frost border border-blue-accent/30'
          : 'text-blue-ice/50 hover:text-blue-ice hover:bg-navy-800/60 border border-transparent'
        }`}
      title={collapsed ? item.label : ''}
    >
      <span className={`text-sm flex-shrink-0 font-mono ${active ? 'text-blue-mid' : 'text-blue-mid/40 group-hover:text-blue-mid/70'}`}>
        {item.icon}
      </span>
      {!collapsed && (
        <span className="text-sm font-medium truncate">{item.label}</span>
      )}
      {!collapsed && active && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-accent flex-shrink-0" />
      )}
    </Link>
  );
}
