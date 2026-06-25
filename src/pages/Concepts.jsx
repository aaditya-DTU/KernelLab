export default function Concepts() {
  const sections = [
    {
      title: 'What Is a Process?',
      icon: '◈',
      content: `A process is a program in execution. It's not just the code — it includes the current activity 
        represented by the value of the Program Counter, the contents of the processor's registers, and the 
        process stack (temporary data like function parameters, return addresses, local variables), a data 
        section containing global variables, and a heap dynamically allocated during runtime.`,
      subsections: [
        {
          title: 'Process Control Block (PCB)',
          content: 'The OS represents each process via a PCB — a data structure containing:',
          items: [
            'Process state (new, ready, running, waiting, terminated)',
            'Process ID (PID) — unique identifier',
            'Program Counter — address of next instruction',
            'CPU registers — contents of all registers for context switching',
            'CPU scheduling info — priority, scheduling queue pointers',
            'Memory management info — base/limit registers, page tables',
            'Accounting info — CPU time used, clock time, job/process numbers',
            'I/O status info — list of open files, I/O devices allocated',
          ],
        },
      ],
      code: `// Simplified PCB representation
struct PCB {
  int pid;             // Process ID
  enum { NEW, READY, RUNNING, WAITING, TERMINATED } state;
  int program_counter; // Next instruction address
  int registers[32];   // CPU register values
  int priority;        // Scheduling priority
  int burst_time;      // Expected CPU burst
  int arrival_time;    // When process entered ready queue
  struct PCB* next;    // Queue pointer
};`,
    },
    {
      title: 'Process States',
      icon: '◉',
      content: 'A process passes through a series of states during its lifetime.',
      states: [
        { name: 'New', color: '#8B5CF6', desc: 'Process is being created' },
        { name: 'Ready', color: '#3B82F6', desc: 'Waiting to be assigned to a CPU core' },
        { name: 'Running', color: '#10B981', desc: 'Instructions are being executed' },
        { name: 'Waiting', color: '#F59E0B', desc: 'Waiting for an event (I/O completion, signal)' },
        { name: 'Terminated', color: '#EF4444', desc: 'Process has finished execution' },
      ],
    },
    {
      title: 'CPU Burst vs I/O Burst',
      icon: '⬡',
      content: `Process execution alternates between CPU bursts (pure computation) and I/O bursts (waiting for 
        I/O operations). The cycle: CPU burst → I/O burst → CPU burst → I/O burst → ... → last CPU burst → terminate.
        
        Processes with short CPU bursts and many I/O bursts are called I/O-bound. Those with long CPU bursts 
        and few I/O waits are CPU-bound. This distinction is crucial for scheduler design — MLFQ exploits it 
        to automatically prioritize interactive (I/O-bound) processes.`,
    },
    {
      title: 'Types of Schedulers',
      icon: '▶',
      content: 'The OS employs multiple schedulers at different timescales:',
      subsections: [
        {
          title: 'Long-Term Scheduler (Job Scheduler)',
          content: 'Controls the degree of multiprogramming — selects which processes are admitted to the ready queue from the job pool. Invoked infrequently (seconds, minutes). Controls the mix of I/O-bound and CPU-bound processes.',
        },
        {
          title: 'Short-Term Scheduler (CPU Scheduler)',
          content: 'Selects which ready process gets the CPU next. Invoked very frequently (milliseconds). Must be fast — if it takes 10ms to decide, and average burst is 100ms, 10% of CPU time is wasted on scheduling.',
        },
        {
          title: 'Medium-Term Scheduler (Swapper)',
          content: 'Removes processes from memory (swapping) to reduce degree of multiprogramming. Process is swapped back in later and continues where it left off.',
        },
      ],
    },
    {
      title: 'Scheduling Criteria',
      icon: '◎',
      content: 'Different scheduling algorithms optimize different objectives:',
      criteria: [
        { name: 'CPU Utilization', good: 'Maximize', desc: 'Keep CPU as busy as possible. Ranges from 40% (lightly loaded) to 90% (heavily loaded).' },
        { name: 'Throughput', good: 'Maximize', desc: 'Number of processes completing per time unit. Varies from 1 per hour (long batch) to 10 per second (short transactions).' },
        { name: 'Turnaround Time', good: 'Minimize', desc: 'Time from submission to completion: waiting in queue + executing in CPU + doing I/O.' },
        { name: 'Waiting Time', good: 'Minimize', desc: 'Total time spent waiting in the ready queue. The scheduler only affects waiting time — burst time is fixed.' },
        { name: 'Response Time', good: 'Minimize', desc: 'Time from submission until first response starts. Critical for interactive systems — the user sees this.' },
      ],
    },
    {
      title: 'Preemptive vs Non-Preemptive',
      icon: '◈',
      content: `Scheduling decisions can occur under four circumstances:
        1. When a process switches from running → waiting (e.g., I/O request)
        2. When a process switches from running → ready (e.g., interrupt)
        3. When a process switches from waiting → ready (e.g., I/O completion)
        4. When a process terminates`,
      subsections: [
        {
          title: 'Non-Preemptive (Cooperative)',
          content: 'Scheduling only occurs at circumstances 1 and 4. Once CPU is given to a process, it keeps it until it releases the CPU via termination or I/O wait. Easy to implement. Used in older OS (Windows 3.x, Mac OS Classic).',
        },
        {
          title: 'Preemptive',
          content: 'Scheduling can occur at all four circumstances. A running process can be forcibly removed from CPU. Requires hardware support (timer interrupts). Essential for responsive multi-user systems. All modern OS use this.',
        },
      ],
      note: 'Preemption introduces race conditions — a process may be preempted mid-update of shared kernel data. This is why OS kernels have complex locking mechanisms.',
    },
    {
      title: 'Context Switching',
      icon: '⬡',
      content: `When CPU switches from process P0 to P1, the kernel must save the state of P0 into its PCB 
        and load the saved state for P1. The time for a context switch is pure overhead — no useful work is 
        done during it.`,
      code: `// Context switch pseudocode
void context_switch(PCB* old, PCB* new) {
  // Save running process state
  old->registers = cpu.registers;
  old->program_counter = cpu.pc;
  old->state = READY;
  
  // Load new process state
  cpu.registers = new->registers;
  cpu.pc = new->program_counter;
  new->state = RUNNING;
  
  // Switch memory maps (TLB flush, page table update)
  set_page_table(new->page_table_base);
}
// On modern hardware: ~1-10 microseconds
// Includes TLB flush if no ASID support — very expensive`,
    },
  ];

  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="section-label mb-1">Theory</div>
          <h1 className="text-3xl font-bold font-mono text-blue-frost">Fundamentals</h1>
          <p className="text-blue-ice/50 mt-2 text-sm max-w-xl">
            Everything you need to understand before diving into scheduling algorithms.
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section, si) => (
            <div key={si} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-xl text-blue-mid/60">{section.icon}</div>
                <h2 className="text-xl font-bold font-mono text-blue-frost">{section.title}</h2>
              </div>

              <p className="text-blue-ice/60 text-sm leading-relaxed mb-4 whitespace-pre-line">
                {section.content}
              </p>

              {section.states && (
                <div className="flex flex-col gap-2 mb-4">
                  {section.states.map((s, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-navy-900/60 rounded-lg border border-navy-700/30">
                      <div className="flex items-center gap-2 w-28 flex-shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                        <span className="font-mono font-bold text-sm" style={{ color: s.color }}>{s.name}</span>
                      </div>
                      <span className="text-xs text-blue-ice/50">{s.desc}</span>
                    </div>
                  ))}
                </div>
              )}

              {section.criteria && (
                <div className="space-y-3 mb-4">
                  {section.criteria.map((c, i) => (
                    <div key={i} className="p-4 bg-navy-900/60 rounded-lg border border-navy-700/30">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono font-semibold text-blue-frost text-sm">{c.name}</span>
                        <span className={`badge text-[10px] border ${c.good === 'Maximize'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-blue-accent/10 text-blue-mid border-blue-accent/20'}`}>
                          {c.good}
                        </span>
                      </div>
                      <p className="text-xs text-blue-ice/50">{c.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {section.subsections?.map((sub, si) => (
                <div key={si} className="mt-4 pl-4 border-l-2 border-blue-accent/20">
                  <h3 className="font-mono font-semibold text-blue-mid text-sm mb-2">{sub.title}</h3>
                  <p className="text-xs text-blue-ice/50 leading-relaxed mb-2">{sub.content}</p>
                  {sub.items && (
                    <ul className="space-y-1">
                      {sub.items.map((item, ii) => (
                        <li key={ii} className="flex gap-2 text-xs text-blue-ice/40">
                          <span className="text-blue-accent/40 flex-shrink-0">–</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {section.note && (
                <div className="mt-4 p-3 bg-amber-500/5 border border-amber-500/20 rounded-lg">
                  <p className="text-xs text-amber-400/70">
                    <span className="font-bold">Note: </span>{section.note}
                  </p>
                </div>
              )}

              {section.code && (
                <div className="mt-4">
                  <div className="code-block text-xs overflow-x-auto">
                    <pre className="text-blue-ice/70">{section.code}</pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
