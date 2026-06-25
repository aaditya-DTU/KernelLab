export default function RealWorld() {
  const systems = [
    {
      name: 'Linux — Completely Fair Scheduler',
      tag: 'kernel/sched/fair.c',
      color: '#F59E0B',
      icon: '🐧',
      overview: `CFS is Linux's default scheduler since kernel 2.6.23. It implements a "weighted fair queuing" model using a red-black tree keyed on vruntime. Every process gets CPU proportional to its weight (derived from nice value). No process is ever truly starved — the one with lowest vruntime always wins next.`,
      details: [
        { label: 'Algorithm basis', value: 'Weighted Fair Queuing → approximates ideal multi-tasking CPU' },
        { label: 'Data structure', value: 'Red-black tree (O(log n) insert/delete, O(1) min)' },
        { label: 'Key metric', value: 'vruntime — virtual runtime weighted by nice priority' },
        { label: 'Target latency', value: '6ms (every task runs at least once per 6ms cycle)' },
        { label: 'Min granularity', value: '0.75ms (prevents starvation via tiny slices)' },
        { label: 'Priority levels', value: 'nice -20 to +19, mapped to weights (88761 to 15)' },
        { label: 'Group scheduling', value: 'cgroups — entire groups get a CPU share, not just tasks' },
      ],
      insight: `CFS solves the fundamental tension in scheduling: fairness vs. interactivity. By using vruntime instead of actual time, I/O-bound processes (which sleep often) naturally have lower vruntime and jump to the front of the queue when they wake. CPU-bound processes accumulate vruntime and sink to the back. No complex heuristics needed — the math handles it.`,
    },
    {
      name: 'Windows NT — Multilevel Priority Scheduler',
      tag: 'ntoskrnl.exe',
      color: '#3B82F6',
      icon: '🪟',
      overview: `Windows uses a 32-level priority system split into real-time (16–31) and dynamic (0–15) bands. The scheduler is a preemptive, priority-based MLFQ variant. Higher-priority threads always preempt lower ones. Within the same priority, threads use round-robin with configurable quanta.`,
      details: [
        { label: 'Priority levels', value: '32 levels (0=zero-page thread, 1-15=dynamic, 16-31=real-time)' },
        { label: 'Quantum length', value: 'Workstation: 2 ticks (~30ms); Server: 12 ticks (~180ms)' },
        { label: 'Foreground boost', value: 'Active window gets 3x longer quantum on desktop' },
        { label: 'I/O completion boost', value: '+1 to +8 priority boost after I/O wait, decays 1/quantum' },
        { label: 'Starvation prevention', value: 'After 300 quanta starvation, boost to level 15 for 2 quanta' },
        { label: 'Processor affinity', value: 'Threads have ideal processor, migrate when imbalanced' },
        { label: 'API', value: 'SetPriorityClass(), SetThreadPriority(), SetThreadAffinityMask()' },
      ],
      insight: `Windows's dynamic priority boosting is a pragmatic engineering solution to the starvation problem. Rather than elegant math, it uses a collection of heuristics: boost after I/O, boost foreground windows, boost after starvation. This works well for desktop workloads but can be unpredictable for latency-sensitive applications — which is why Windows Server uses longer quanta and fewer boosts.`,
    },
    {
      name: 'macOS — Grand Central Dispatch',
      tag: 'libdispatch',
      color: '#8B5CF6',
      icon: '🍎',
      overview: `GCD abstracts thread management behind a work queue model. Developers submit blocks/closures to dispatch queues; GCD decides how many threads to create and which CPU core runs each task. The system-level scheduler (XNU kernel) uses a hybrid approach combining Mach thread priorities with BSD nice values.`,
      details: [
        { label: 'Programming model', value: 'Work queues (not raw threads) — GCD manages thread pool' },
        { label: 'Queue types', value: 'Serial, Concurrent, Main (UI thread), Global (shared)' },
        { label: 'QoS classes', value: 'User-interactive, User-initiated, Utility, Background, Default' },
        { label: 'Kernel scheduler', value: 'XNU: Mach thread scheduler (priority 0–127) + POSIX layer' },
        { label: 'CPU topology', value: 'Apple Silicon: P-cores (performance) + E-cores (efficiency)' },
        { label: 'Thread count', value: 'Automatically scales with available cores and workload' },
        { label: 'API', value: 'DispatchQueue, DispatchGroup, DispatchSemaphore, async/await (Swift)' },
      ],
      insight: `GCD's genius is removing CPU scheduling from the developer's responsibility entirely. On Apple Silicon, the OS maps QoS classes to core types — User-Interactive work runs on fast P-cores, Background work on E-cores. Developers just say "this is background" and hardware handles the rest. The scheduling decision is now a hardware concern, not software.`,
    },
    {
      name: 'Kubernetes — Pod Scheduler',
      tag: 'kube-scheduler',
      color: '#06B6D4',
      icon: '☸️',
      overview: `Kubernetes' scheduler places Pods onto cluster Nodes — a different abstraction level than CPU scheduling, but the same fundamental problem: assign work units to compute resources. It uses a two-phase process: Filtering (which nodes CAN run this pod) then Scoring (which node SHOULD run it).`,
      details: [
        { label: 'Algorithm', value: 'Two-phase: Filtering + Scoring (pluggable via scheduler framework)' },
        { label: 'Resource model', value: 'requests (guaranteed) vs limits (maximum) per container' },
        { label: 'Bin packing', value: 'Score nodes by resource utilization — pack efficiently' },
        { label: 'Topology', value: 'Node affinity, pod affinity/anti-affinity, taints & tolerations' },
        { label: 'Priority classes', value: 'PriorityClass objects map pods to eviction priority (0–1B)' },
        { label: 'Preemption', value: 'High-priority pods can evict lower-priority ones' },
        { label: 'Custom schedulers', value: 'Pluggable — replace or extend default scheduler' },
      ],
      insight: `Kubernetes scheduling is essentially priority scheduling at the cluster level. The same tradeoffs apply: how do you balance fairness with priority? How do you prevent starvation? Kubernetes solves it with PriorityClasses and preemption — a high-priority Pod can kick out a lower-priority one from a Node, exactly like preemptive priority scheduling on a CPU.`,
    },
    {
      name: 'Database — Query Scheduler',
      tag: 'PostgreSQL / MySQL',
      color: '#10B981',
      icon: '🗄️',
      overview: `Database engines have their own internal schedulers for query execution, buffer pool management, and I/O. PostgreSQL's bgwriter and autovacuum work in the background with low priority. Connection poolers (PgBouncer) implement their own scheduling at the connection level.`,
      details: [
        { label: 'Query planner', value: 'Cost-based optimizer chooses execution plan (like SJF — shortest estimated cost wins)' },
        { label: 'Parallel queries', value: 'PostgreSQL 9.6+: parallel seq scans, hash joins with worker process pool' },
        { label: 'bgwriter', value: 'Runs at fixed interval writing dirty pages — like FCFS for dirty buffer queue' },
        { label: 'Autovacuum', value: 'Background cleanup with adjustable cost_delay — throttled to not starve queries' },
        { label: 'Lock manager', value: 'Deadlock detection every 1s, priority given to lock waiters in arrival order' },
        { label: 'Connection limit', value: 'max_connections is a scheduling bound — beyond it, clients wait/reject' },
        { label: 'PgBouncer', value: 'Server connection pool: transaction-level pooling = aggressive time-sharing' },
      ],
      insight: `The query cost estimator in PostgreSQL is essentially predicting burst time — and using that prediction to choose the cheapest plan (like SJF). The parallel query executor is a mini-scheduler assigning work to worker processes. Autovacuum is a background process with explicitly reduced priority via cost delays — a practical implementation of priority scheduling to protect foreground query latency.`,
    },
    {
      name: 'FreeRTOS — Real-Time Scheduler',
      tag: 'tasks.c',
      color: '#EF4444',
      icon: '⚡',
      overview: `FreeRTOS is a widely-used open-source RTOS for embedded systems. Its scheduler is a preemptive, fixed-priority scheduler with optional time-slicing between equal-priority tasks. Tick resolution is configurable (typically 1ms). It runs on everything from ESP32 to ARM Cortex-M to RISC-V.`,
      details: [
        { label: 'Algorithm', value: 'Preemptive fixed-priority (like Priority-P) + optional RR at same level' },
        { label: 'Priority levels', value: 'configMAX_PRIORITIES (typically 32), higher number = higher priority' },
        { label: 'Tick rate', value: 'configTICK_RATE_HZ (typically 1000Hz = 1ms tick)' },
        { label: 'Task states', value: 'Running, Ready, Blocked, Suspended' },
        { label: 'Stack', value: 'Each task has fixed stack — stack overflow detection optional' },
        { label: 'Key APIs', value: 'xTaskCreate(), vTaskDelay(), xQueueSend(), xSemaphoreTake()' },
        { label: 'Idle task', value: 'Lowest priority task always runnable — handles heap garbage collection' },
      ],
      insight: `FreeRTOS is priority scheduling in its purest form — no dynamic boosts, no fairness heuristics, no vruntime. Highest priority wins, always. This predictability is exactly what embedded real-time systems need: if the motor control task (priority 10) needs to run, the data logging task (priority 3) stops immediately. No surprises. Determinism over fairness.`,
    },
  ];

  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="section-label mb-1">Production</div>
          <h1 className="text-3xl font-bold font-mono text-blue-frost">Real World</h1>
          <p className="text-blue-ice/50 mt-2 text-sm max-w-xl">
            How the algorithms you've learned manifest in production systems — from OS kernels to cloud orchestrators.
          </p>
        </div>

        <div className="space-y-6">
          {systems.map((sys, i) => (
            <div key={i} className="card overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-navy-700/40"
                   style={{ background: `linear-gradient(135deg, ${sys.color}08 0%, transparent 60%)` }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xl">{sys.icon}</span>
                      <h2 className="text-lg font-bold font-mono text-blue-frost">{sys.name}</h2>
                    </div>
                    <code className="text-xs text-blue-mid/40 font-mono">{sys.tag}</code>
                  </div>
                  <div className="w-3 h-3 rounded-full flex-shrink-0 mt-1"
                       style={{ backgroundColor: sys.color, boxShadow: `0 0 10px ${sys.color}60` }} />
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* Overview */}
                <p className="text-blue-ice/60 text-sm leading-relaxed">{sys.overview}</p>

                {/* Details grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {sys.details.map((d, di) => (
                    <div key={di} className="flex gap-2 p-2.5 bg-navy-900/50 rounded-lg border border-navy-700/30">
                      <span className="text-xs font-mono font-semibold text-blue-mid/50 flex-shrink-0 w-28 truncate">{d.label}</span>
                      <span className="text-xs text-blue-ice/50 leading-relaxed">{d.value}</span>
                    </div>
                  ))}
                </div>

                {/* Key insight */}
                <div className="p-4 rounded-lg border-l-4 bg-navy-900/40"
                     style={{ borderColor: sys.color + '60', backgroundColor: sys.color + '08' }}>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest mb-2"
                       style={{ color: sys.color + 'aa' }}>Key Insight</div>
                  <p className="text-xs text-blue-ice/60 leading-relaxed">{sys.insight}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
