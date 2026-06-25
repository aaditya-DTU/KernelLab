export default function Architecture() {
  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="section-label mb-1">Under the Hood</div>
          <h1 className="text-3xl font-bold font-mono text-blue-frost">Architecture</h1>
          <p className="text-blue-ice/50 mt-2 text-sm max-w-xl">
            How real operating systems implement CPU scheduling internally — data structures, kernel code paths, and design tradeoffs.
          </p>
        </div>

        <div className="space-y-8">

          {/* OS Scheduler Pipeline */}
          <div className="card p-6">
            <h2 className="text-xl font-bold font-mono text-blue-frost mb-2">OS Scheduler Pipeline</h2>
            <p className="text-blue-ice/50 text-sm mb-6">From timer interrupt to process running — what happens inside the kernel.</p>
            <div className="flex flex-col gap-0">
              {[
                { step: '1', label: 'Timer Interrupt Fires', desc: 'Hardware timer fires every ~4ms (HZ=250 on Linux). CPU jumps to interrupt handler in kernel space.', color: '#3B82F6' },
                { step: '2', label: 'Kernel Preemption Check', desc: 'Kernel checks if current task\'s time slice is exhausted (need_resched flag). If yes, schedules.', color: '#8B5CF6' },
                { step: '3', label: 'pick_next_task()', desc: 'Scheduler classes are tried in priority order: Stop → Deadline → RT → CFS → Idle. First non-empty class wins.', color: '#06B6D4' },
                { step: '4', label: 'Context Switch', desc: 'switch_to() saves registers, switches stack pointer, loads new page tables. ~1–5μs on modern hardware.', color: '#10B981' },
                { step: '5', label: 'New Process Runs', desc: 'Control returns to new process\'s instruction pointer. It has no idea it was ever preempted.', color: '#F59E0B' },
              ].map((s, i, arr) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-xs font-mono font-bold"
                         style={{ borderColor: s.color, color: s.color, backgroundColor: `${s.color}15` }}>
                      {s.step}
                    </div>
                    {i < arr.length - 1 && <div className="w-0.5 h-8 bg-navy-600/50" />}
                  </div>
                  <div className="pb-6">
                    <div className="font-mono font-semibold text-blue-frost text-sm mb-1">{s.label}</div>
                    <p className="text-xs text-blue-ice/50 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ready Queue Data Structures */}
          <div className="card p-6">
            <h2 className="text-xl font-bold font-mono text-blue-frost mb-2">Ready Queue Data Structures</h2>
            <p className="text-blue-ice/50 text-sm mb-5">The data structure backing the ready queue directly determines scheduling complexity.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  name: 'FIFO / Linked List',
                  algo: 'FCFS, RR',
                  insert: 'O(1)',
                  extract: 'O(1)',
                  color: '#3B82F6',
                  desc: 'Simple head/tail pointers. Enqueue at tail, dequeue from head. No ordering needed.',
                  code: `struct list_head {
  struct list_head *next, *prev;
};
// O(1) enqueue + dequeue`,
                },
                {
                  name: 'Priority Heap',
                  algo: 'SJF, Priority',
                  insert: 'O(log n)',
                  extract: 'O(log n)',
                  color: '#8B5CF6',
                  desc: 'Min-heap keyed on burst time or priority. Extract-min gives next process to run.',
                  code: `typedef struct {
  int key;   // priority or burst
  PCB *proc;
} HeapNode;
// Min-heap: O(log n) ops`,
                },
                {
                  name: 'Red-Black Tree',
                  algo: 'Linux CFS',
                  insert: 'O(log n)',
                  extract: 'O(log n)',
                  color: '#06B6D4',
                  desc: 'Self-balancing BST keyed on vruntime. Leftmost node = process that has run least. O(1) leftmost access cached.',
                  code: `struct rb_node {
  unsigned long  __rb_parent_color;
  struct rb_node *rb_right;
  struct rb_node *rb_left;
};
// vruntime = key, leftmost cached`,
                },
              ].map((ds, i) => (
                <div key={i} className="bg-navy-900/60 rounded-xl border border-navy-700/40 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ds.color }} />
                    <span className="font-mono font-bold text-blue-frost text-sm">{ds.name}</span>
                  </div>
                  <div className="text-[10px] font-mono text-blue-mid/40 mb-2">Used by: {ds.algo}</div>
                  <p className="text-xs text-blue-ice/50 mb-3 leading-relaxed">{ds.desc}</p>
                  <div className="flex gap-2 mb-3">
                    <span className="badge bg-navy-700 text-blue-ice/60 border-navy-600/50 text-[10px]">Insert: {ds.insert}</span>
                    <span className="badge bg-navy-700 text-blue-ice/60 border-navy-600/50 text-[10px]">Extract: {ds.extract}</span>
                  </div>
                  <pre className="text-[10px] font-mono text-blue-mid/50 bg-navy-950 rounded-lg p-2 overflow-x-auto">{ds.code}</pre>
                </div>
              ))}
            </div>
          </div>

          {/* Linux CFS */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="badge bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Linux Kernel</span>
              <h2 className="text-xl font-bold font-mono text-blue-frost">Completely Fair Scheduler (CFS)</h2>
            </div>
            <p className="text-blue-ice/50 text-sm mb-5">
              Introduced in Linux 2.6.23 (2007), CFS replaced the O(1) scheduler. It aims to give every runnable task an equal share of CPU time — modeled as an "ideal, perfectly multitasking processor."
            </p>

            <div className="space-y-4">
              {[
                {
                  title: 'vruntime — The Core Concept',
                  content: `Every task has a vruntime (virtual runtime) — how much CPU time it has consumed, weighted by its priority. CFS always runs the task with the smallest vruntime (leftmost node in the red-black tree).`,
                  code: `// vruntime update on every scheduler tick (simplified)
static void update_curr(struct cfs_rq *cfs_rq) {
    struct sched_entity *curr = cfs_rq->curr;
    u64 now = rq_clock_task(rq_of(cfs_rq));
    u64 delta_exec = now - curr->exec_start;
    
    // Weight by nice value — lower nice = higher weight = slower vruntime growth
    curr->vruntime += calc_delta_fair(delta_exec, curr);
    curr->exec_start = now;
    
    // Update min_vruntime (leftmost in rb-tree, cached)
    update_min_vruntime(cfs_rq);
}`,
                },
                {
                  title: 'Nice Values and Weights',
                  content: `Linux maps nice values (-20 to +19) to weights using a precomputed table. A task with nice=-1 gets ~25% more CPU than nice=0. CFS uses these weights to scale vruntime growth rate — higher priority tasks' vruntime grows slower, so they stay at the left of the tree longer.`,
                  code: `// Weight table (kernel source: kernel/sched/core.c)
const int sched_prio_to_weight[40] = {
 /* -20 */     88761, 71755, 56483, 46273, 36291,
 /* -15 */     29154, 23254, 18705, 14949, 11916,
 /* -10 */      9548,  7620,  6100,  4904,  3906,
 /*  -5 */      3121,  2501,  1991,  1586,  1277,
 /*   0 */      1024,   820,   655,   526,   423,
 /*   5 */       335,   272,   215,   172,   137,
 /*  10 */       110,    87,    70,    56,    45,
 /*  15 */        36,    29,    23,    18,    15,
};
// nice=0 → weight=1024, nice=1 → weight=820 (~80% of nice=0)`,
                },
                {
                  title: 'Scheduling Latency and Minimum Granularity',
                  content: `CFS guarantees every runnable task runs within a target latency period (default: 6ms with ≤8 tasks, scales beyond). Each task gets latency/nr_running time. A minimum granularity (default: 0.75ms) prevents excessive context switching with many tasks.`,
                  code: `// Simplified time slice calculation
u64 sched_slice(struct cfs_rq *cfs_rq, struct sched_entity *se) {
    u64 slice = __sched_period(cfs_rq->nr_running + !se->on_rq);
    // Weighted by task's share of total weight
    slice *= se->load.weight;
    slice /= cfs_rq->load.weight;
    return max(slice, sysctl_sched_min_granularity);
}
// __sched_period = max(6ms, nr_running * 0.75ms)`,
                },
              ].map((item, i) => (
                <div key={i} className="bg-navy-900/40 rounded-xl border border-navy-700/30 p-4">
                  <h3 className="font-mono font-semibold text-blue-mid text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-blue-ice/50 leading-relaxed mb-3">{item.content}</p>
                  <pre className="text-[10px] font-mono text-blue-ice/60 bg-navy-950 rounded-lg p-3 overflow-x-auto leading-relaxed">{item.code}</pre>
                </div>
              ))}
            </div>
          </div>

          {/* Windows Scheduler */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="badge bg-blue-500/10 text-blue-400 border-blue-500/20">Windows NT</span>
              <h2 className="text-xl font-bold font-mono text-blue-frost">Windows Thread Scheduler</h2>
            </div>
            <p className="text-blue-ice/50 text-sm mb-5">
              Windows uses a preemptive, priority-based scheduler with 32 priority levels split into two bands: real-time (16–31) and dynamic (1–15). Priority 0 is reserved for the zero-page thread.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'Priority Classes & Levels',
                  content: `Each process has a priority class (Idle, Below Normal, Normal, Above Normal, High, Real-time). Each thread has a relative priority within that class (Lowest, Below Normal, Normal, Above Normal, Highest, Time Critical). Combined, they map to one of the 32 levels.`,
                  color: '#3B82F6',
                },
                {
                  title: 'Dynamic Priority Boosting',
                  content: `Windows temporarily boosts thread priority in specific situations: after a thread wakes from I/O wait (+1 to +8 depending on device type), after waiting on a user-input event (keyboard, mouse), after a GUI foreground thread is starved. The boost decays by 1 each quantum until it returns to base.`,
                  color: '#8B5CF6',
                },
                {
                  title: 'Quantum Length',
                  content: `Windows workstation: short quanta (2 clock ticks = ~15ms on most hardware). Windows Server: longer quanta (12 clock ticks ≈ 120ms) to reduce context switching overhead in server workloads. Foreground apps get 3x longer quantum on desktop Windows.`,
                  color: '#10B981',
                },
                {
                  title: 'NUMA Awareness',
                  content: `On multi-processor systems, the Windows scheduler tries to keep threads on their ideal processor (set at thread creation) to maximize cache locality. It also balances load across processors using a "per-processor ready queue" model with periodic load-balancing.`,
                  color: '#F59E0B',
                },
              ].map((item, i) => (
                <div key={i} className="bg-navy-900/40 rounded-xl border border-navy-700/30 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <h3 className="font-mono font-semibold text-blue-frost text-sm">{item.title}</h3>
                  </div>
                  <p className="text-xs text-blue-ice/50 leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Real-Time Scheduling */}
          <div className="card p-6">
            <h2 className="text-xl font-bold font-mono text-blue-frost mb-2">Real-Time Scheduling</h2>
            <p className="text-blue-ice/50 text-sm mb-5">
              Real-time systems have deadlines — tasks must complete within a specified time. Two classic algorithms dominate.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-navy-900/40 rounded-xl border border-navy-700/30 p-4">
                <h3 className="font-mono font-bold text-blue-frost text-sm mb-1">Rate Monotonic (RM)</h3>
                <span className="badge bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px] mb-3 inline-block">Static Priority</span>
                <p className="text-xs text-blue-ice/50 leading-relaxed mb-3">
                  Assign priority inversely proportional to period — shorter period = higher priority. Proven optimal among fixed-priority algorithms. CPU utilization bound: n(2^(1/n) - 1) → 69.3% as n→∞.
                </p>
                <pre className="text-[10px] font-mono text-blue-ice/60 bg-navy-950 rounded-lg p-2">{`// Schedulability test
// n tasks, each with period P and execution C
// Utilizable if:
U = Σ(Ci/Pi) ≤ n(2^(1/n) - 1)
// For n=3: U ≤ 0.779`}</pre>
              </div>
              <div className="bg-navy-900/40 rounded-xl border border-navy-700/30 p-4">
                <h3 className="font-mono font-bold text-blue-frost text-sm mb-1">Earliest Deadline First (EDF)</h3>
                <span className="badge bg-blue-accent/10 text-blue-mid border-blue-accent/20 text-[10px] mb-3 inline-block">Dynamic Priority</span>
                <p className="text-xs text-blue-ice/50 leading-relaxed mb-3">
                  Always run the task with the nearest deadline. Provably optimal for preemptive uniprocessor scheduling — can achieve 100% CPU utilization while meeting all deadlines (if feasible). Used in POSIX SCHED_DEADLINE on Linux.
                </p>
                <pre className="text-[10px] font-mono text-blue-ice/60 bg-navy-950 rounded-lg p-2">{`// POSIX SCHED_DEADLINE example (Linux)
struct sched_attr attr = {
    .size        = sizeof(attr),
    .sched_policy = SCHED_DEADLINE,
    .sched_runtime  = 5000000,  // 5ms exec budget
    .sched_period   = 10000000, // 10ms period
    .sched_deadline = 10000000, // 10ms deadline
};
sched_setattr(0, &attr, 0);`}</pre>
              </div>
            </div>
          </div>

          {/* Multiprocessor Scheduling */}
          <div className="card p-6">
            <h2 className="text-xl font-bold font-mono text-blue-frost mb-2">Multiprocessor & SMP Scheduling</h2>
            <p className="text-blue-ice/50 text-sm mb-5">
              Multi-core systems introduce new complexities: cache affinity, load balancing, NUMA topology, and lock contention.
            </p>
            <div className="space-y-3">
              {[
                { title: 'Symmetric Multiprocessing (SMP)', desc: 'Each CPU has its own per-CPU run queue. A migration thread periodically pulls tasks from overloaded CPUs (load balancing). Per-CPU queues avoid global lock contention — this is how Linux scales to 1000s of cores.' },
                { title: 'Cache Affinity', desc: 'A process that ran on CPU0 has its data in CPU0\'s L1/L2 cache. Migrating it to CPU1 causes cold cache misses. Modern schedulers try to keep tasks on their last CPU ("sticky" affinity), migrating only when imbalance is significant.' },
                { title: 'NUMA Awareness', desc: 'On NUMA systems, memory access time depends on which node the memory is on. Linux\'s scheduler groups CPUs into scheduling domains — tasks are balanced within a domain before crossing NUMA boundaries.' },
                { title: 'Gang Scheduling', desc: 'For parallel programs (MPI jobs), schedule all threads of a process simultaneously across CPUs. Avoids threads waiting for each other (spinning) when some are scheduled and others aren\'t.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-navy-900/40 rounded-lg border border-navy-700/30">
                  <div className="w-1 rounded-full bg-blue-accent/40 flex-shrink-0" />
                  <div>
                    <div className="font-mono font-semibold text-blue-frost text-sm mb-1">{item.title}</div>
                    <p className="text-xs text-blue-ice/50 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
