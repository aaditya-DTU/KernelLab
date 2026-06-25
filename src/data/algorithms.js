export const PROCESS_COLORS = [
  '#3B82F6', '#8B5CF6', '#06B6D4', '#10B981',
  '#F59E0B', '#EF4444', '#EC4899', '#14B8A6',
];

export const algorithms = [
  {
    id: 'fcfs',
    name: 'FCFS',
    fullName: 'First Come First Serve',
    type: 'Non-Preemptive',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    color: '#3B82F6',
    tag: 'Simple',
    hasPriority: false,
    hasQuantum: false,
    description: 'The simplest scheduling algorithm. Processes are executed in the order they arrive in the ready queue. The process that arrives first gets the CPU first and runs until completion.',
    howItWorks: [
      'Processes are added to a FIFO queue as they arrive',
      'The CPU picks the process at the front of the queue',
      'Process runs until it completes (non-preemptive)',
      'Next process in queue is then executed',
    ],
    pros: [
      'Simple to implement and understand',
      'No starvation — every process eventually runs',
      'Low scheduling overhead',
      'Fair in terms of arrival order',
    ],
    cons: [
      'Convoy effect: short processes stuck behind long ones',
      'High average waiting time, especially with varied burst times',
      'Not optimal for interactive systems',
      'Poor for time-sharing environments',
    ],
    realWorld: [
      'Print spoolers and batch processing systems',
      'Simple OS task queues where fairness by arrival matters',
      'Network packet queuing (FIFO queues)',
      'Database query queues for sequential workloads',
    ],
    pseudocode: `procedure FCFS(processes):
  sort processes by arrival_time (ascending)
  time ← 0
  
  for each process P in sorted order:
    if time < P.arrival_time:
      idle until P.arrival_time
      time ← P.arrival_time
    
    P.start_time ← time
    execute P for P.burst_time units
    time ← time + P.burst_time
    P.completion_time ← time
    
    P.turnaround ← P.completion_time - P.arrival_time
    P.waiting    ← P.turnaround - P.burst_time`,
    implementation: {
      javascript: `function fcfs(processes) {
  const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
  let time = 0;
  
  return sorted.map(p => {
    if (time < p.arrival) time = p.arrival; // idle gap
    const start = time;
    time += p.burst;
    return {
      ...p,
      start,
      completion: time,
      turnaround: time - p.arrival,
      waiting: time - p.arrival - p.burst,
    };
  });
}`,
      python: `def fcfs(processes):
    processes.sort(key=lambda p: p['arrival'])
    time = 0
    result = []
    
    for p in processes:
        if time < p['arrival']:
            time = p['arrival']
        start = time
        time += p['burst']
        result.append({
            **p,
            'start': start,
            'completion': time,
            'turnaround': time - p['arrival'],
            'waiting': time - p['arrival'] - p['burst'],
        })
    return result`,
      c: `void fcfs(Process procs[], int n) {
    // Sort by arrival time
    qsort(procs, n, sizeof(Process), cmp_arrival);
    
    int time = 0;
    for (int i = 0; i < n; i++) {
        if (time < procs[i].arrival)
            time = procs[i].arrival;
        
        procs[i].start = time;
        time += procs[i].burst;
        procs[i].completion = time;
        procs[i].turnaround = time - procs[i].arrival;
        procs[i].waiting = procs[i].turnaround - procs[i].burst;
    }
}`,
    },
  },
  {
    id: 'sjf',
    name: 'SJF',
    fullName: 'Shortest Job First',
    type: 'Non-Preemptive',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    color: '#8B5CF6',
    tag: 'Optimal Waiting',
    hasPriority: false,
    hasQuantum: false,
    description: 'Among all available processes, SJF selects the one with the shortest CPU burst time. This minimizes average waiting time — it is provably optimal for minimizing average waiting time among non-preemptive algorithms.',
    howItWorks: [
      'At each scheduling decision, all arrived processes are considered',
      'The process with the smallest burst time is selected',
      'Selected process runs to completion (non-preemptive)',
      'Ties broken by arrival time',
    ],
    pros: [
      'Minimizes average waiting time (optimal for non-preemptive)',
      'Higher throughput than FCFS for mixed workloads',
      'Good for batch systems where burst times are known',
    ],
    cons: [
      'Requires knowing burst times in advance (impractical)',
      'Starvation: long processes may never run',
      'Not suitable for interactive systems',
      'Burst time prediction is difficult in practice',
    ],
    realWorld: [
      'Batch job schedulers where job durations are estimated',
      'CPU burst prediction using exponential averaging in OS',
      'Task scheduling in workflow engines with known durations',
    ],
    pseudocode: `procedure SJF(processes):
  time ← 0
  done ← empty set
  
  while done ≠ all processes:
    ready ← {P | P.arrival ≤ time AND P ∉ done}
    
    if ready is empty:
      time ← min(arrival of remaining processes)
      continue
    
    P ← process in ready with minimum burst_time
    execute P for P.burst_time units
    time ← time + P.burst_time
    done.add(P)`,
    implementation: {
      javascript: `function sjf(processes) {
  const procs = [...processes];
  let time = 0;
  const done = new Set();
  const result = [];
  
  while (done.size < procs.length) {
    const ready = procs.filter(
      p => p.arrival <= time && !done.has(p.pid)
    );
    if (!ready.length) {
      // Jump to next arrival
      time = Math.min(...procs
        .filter(p => !done.has(p.pid))
        .map(p => p.arrival));
      continue;
    }
    // Pick shortest burst
    ready.sort((a, b) => a.burst - b.burst);
    const p = ready[0];
    const start = time;
    time += p.burst;
    done.add(p.pid);
    result.push({ ...p, start, completion: time,
      turnaround: time - p.arrival,
      waiting: time - p.arrival - p.burst });
  }
  return result;
}`,
      python: `def sjf(processes):
    procs = list(processes)
    time = 0
    done = set()
    result = []
    
    while len(done) < len(procs):
        ready = [p for p in procs 
                 if p['arrival'] <= time and p['pid'] not in done]
        if not ready:
            time = min(p['arrival'] for p in procs 
                      if p['pid'] not in done)
            continue
        
        p = min(ready, key=lambda x: x['burst'])
        start = time
        time += p['burst']
        done.add(p['pid'])
        result.append({**p, 'start': start, 'completion': time,
            'turnaround': time - p['arrival'],
            'waiting': time - p['arrival'] - p['burst']})
    return result`,
      c: `// SJF: pick shortest available at each decision point
void sjf(Process procs[], int n) {
    int time = 0, completed = 0;
    int done[MAX] = {0};
    
    while (completed < n) {
        int sel = -1, minBurst = INT_MAX;
        for (int i = 0; i < n; i++) {
            if (!done[i] && procs[i].arrival <= time
                && procs[i].burst < minBurst) {
                minBurst = procs[i].burst;
                sel = i;
            }
        }
        if (sel == -1) { time++; continue; }
        
        procs[sel].start = time;
        time += procs[sel].burst;
        procs[sel].completion = time;
        procs[sel].turnaround = time - procs[sel].arrival;
        procs[sel].waiting = procs[sel].turnaround - procs[sel].burst;
        done[sel] = 1;
        completed++;
    }
}`,
    },
  },
  {
    id: 'srtf',
    name: 'SRTF',
    fullName: 'Shortest Remaining Time First',
    type: 'Preemptive',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    color: '#06B6D4',
    tag: 'Preemptive SJF',
    hasPriority: false,
    hasQuantum: false,
    description: 'The preemptive version of SJF. When a new process arrives with a burst time shorter than the remaining time of the currently running process, the CPU is preempted and given to the new process.',
    howItWorks: [
      'At every unit of time, check all arrived processes',
      'Run the process with minimum remaining burst time',
      'If a new process arrives with shorter remaining time, preempt',
      'Continue until all processes complete',
    ],
    pros: [
      'Optimal average waiting time among all algorithms',
      'Responsive to short jobs arriving late',
      'Maximum CPU utilization',
    ],
    cons: [
      'High context switching overhead',
      'Starvation of long processes',
      'Requires knowing/predicting remaining burst time',
      'Complex to implement',
    ],
    realWorld: [
      'Theoretical benchmark — rarely used directly in OS',
      'Basis for Linux CFS approximation with vruntime',
      'Optimal solution comparison in scheduling research',
    ],
    pseudocode: `procedure SRTF(processes):
  time ← 0
  remaining[P] ← P.burst_time for all P
  
  while not all processes complete:
    ready ← {P | P.arrival ≤ time AND remaining[P] > 0}
    
    if ready is empty: time++; continue
    
    P ← process in ready with minimum remaining time
    execute P for 1 time unit
    remaining[P] ← remaining[P] - 1
    time ← time + 1
    
    if remaining[P] = 0: mark P complete`,
    implementation: {
      javascript: `function srtf(processes) {
  const procs = processes.map(p => ({...p, rem: p.burst}));
  const gantt = [];
  let time = 0;
  
  while (procs.some(p => p.rem > 0)) {
    const ready = procs.filter(
      p => p.arrival <= time && p.rem > 0
    );
    if (!ready.length) { time++; continue; }
    
    // Always run shortest remaining
    ready.sort((a, b) => a.rem - b.rem);
    const p = ready[0];
    
    // Merge with previous gantt slot if same process
    const last = gantt[gantt.length - 1];
    if (last?.pid === p.pid) last.end++;
    else gantt.push({pid: p.pid, start: time, end: time+1});
    
    p.rem--;
    time++;
  }
  return gantt;
}`,
      python: `def srtf(processes):
    procs = [{**p, 'rem': p['burst']} for p in processes]
    gantt = []
    time = 0
    
    while any(p['rem'] > 0 for p in procs):
        ready = [p for p in procs 
                 if p['arrival'] <= time and p['rem'] > 0]
        if not ready:
            time += 1
            continue
        
        p = min(ready, key=lambda x: x['rem'])
        if gantt and gantt[-1]['pid'] == p['pid']:
            gantt[-1]['end'] += 1
        else:
            gantt.append({'pid': p['pid'], 
                         'start': time, 'end': time + 1})
        p['rem'] -= 1
        time += 1
    return gantt`,
      c: `void srtf(Process procs[], int n) {
    int rem[MAX], time = 0, done = 0;
    for (int i = 0; i < n; i++) rem[i] = procs[i].burst;
    
    while (done < n) {
        int sel = -1, minRem = INT_MAX;
        for (int i = 0; i < n; i++) {
            if (procs[i].arrival <= time && rem[i] > 0
                && rem[i] < minRem) {
                minRem = rem[i];
                sel = i;
            }
        }
        if (sel == -1) { time++; continue; }
        
        rem[sel]--;
        time++;
        if (rem[sel] == 0) {
            procs[sel].completion = time;
            procs[sel].turnaround = time - procs[sel].arrival;
            procs[sel].waiting = procs[sel].turnaround - procs[sel].burst;
            done++;
        }
    }
}`,
    },
  },
  {
    id: 'rr',
    name: 'Round Robin',
    fullName: 'Round Robin',
    type: 'Preemptive',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    color: '#10B981',
    tag: 'Time-Sharing',
    hasPriority: false,
    hasQuantum: true,
    defaultQuantum: 2,
    description: 'Each process gets a fixed time slice (quantum) in a cyclic order. When a process\'s quantum expires, it is preempted and added to the back of the ready queue. The backbone of time-sharing operating systems.',
    howItWorks: [
      'Processes are maintained in a circular FIFO queue',
      'Each process runs for at most one time quantum',
      'If not done, it goes to the back of the queue',
      'New arrivals are added to the queue when they arrive',
    ],
    pros: [
      'Fair — every process gets equal CPU time',
      'Great response time for interactive systems',
      'No starvation',
      'Widely used in real OS time-sharing',
    ],
    cons: [
      'High context switching overhead with small quantum',
      'Larger quantum → degrades to FCFS',
      'Average waiting time often higher than SJF',
      'Quantum selection is critical and tricky',
    ],
    realWorld: [
      'Unix/Linux time-sharing (original implementation)',
      'Windows thread scheduling with quantum-based slices',
      'Network router packet scheduling',
      'CPU time slicing in virtualization (VM schedulers)',
    ],
    pseudocode: `procedure RoundRobin(processes, quantum):
  queue ← empty FIFO queue
  sort processes by arrival time
  time ← 0
  
  enqueue all processes arriving at time 0
  
  while queue is not empty:
    P ← dequeue front process
    exec ← min(quantum, P.remaining)
    execute P for exec time units
    time ← time + exec
    P.remaining ← P.remaining - exec
    
    // Enqueue newly arrived processes
    for each process Q arriving during this slice:
      enqueue Q
    
    if P.remaining > 0:
      enqueue P  // back of queue`,
    implementation: {
      javascript: `function roundRobin(processes, quantum = 2) {
  const procs = processes.map(p => ({...p, rem: p.burst}));
  const sorted = [...procs].sort((a, b) => a.arrival - b.arrival);
  const queue = [];
  const gantt = [];
  let time = 0, idx = 0;
  
  // Seed queue with t=0 arrivals
  while (idx < sorted.length && sorted[idx].arrival <= time)
    queue.push(sorted[idx++]);
  
  while (queue.length || idx < sorted.length) {
    if (!queue.length) {
      time = sorted[idx].arrival; // skip idle
      while (idx < sorted.length && sorted[idx].arrival <= time)
        queue.push(sorted[idx++]);
    }
    const p = queue.shift();
    const exec = Math.min(quantum, p.rem);
    gantt.push({pid: p.pid, start: time, end: time + exec});
    time += exec;
    p.rem -= exec;
    
    // Enqueue new arrivals
    while (idx < sorted.length && sorted[idx].arrival <= time)
      queue.push(sorted[idx++]);
    
    if (p.rem > 0) queue.push(p); // re-queue if not done
  }
  return gantt;
}`,
      python: `from collections import deque

def round_robin(processes, quantum=2):
    procs = [{**p, 'rem': p['burst']} for p in processes]
    sorted_p = sorted(procs, key=lambda x: x['arrival'])
    queue = deque()
    gantt = []
    time, idx = 0, 0
    
    while idx < len(sorted_p) and sorted_p[idx]['arrival'] <= time:
        queue.append(sorted_p[idx]); idx += 1
    
    while queue or idx < len(sorted_p):
        if not queue:
            time = sorted_p[idx]['arrival']
            while idx < len(sorted_p) and sorted_p[idx]['arrival'] <= time:
                queue.append(sorted_p[idx]); idx += 1
        
        p = queue.popleft()
        exec_t = min(quantum, p['rem'])
        gantt.append({'pid': p['pid'], 'start': time, 'end': time + exec_t})
        time += exec_t
        p['rem'] -= exec_t
        
        while idx < len(sorted_p) and sorted_p[idx]['arrival'] <= time:
            queue.append(sorted_p[idx]); idx += 1
        
        if p['rem'] > 0:
            queue.append(p)
    return gantt`,
      c: `void round_robin(Process procs[], int n, int quantum) {
    int rem[MAX], front = 0, rear = 0;
    int queue[MAX*10], time = 0, idx = 0;
    
    for (int i = 0; i < n; i++) rem[i] = procs[i].burst;
    // Sort by arrival (assume pre-sorted)
    
    // Seed queue
    while (idx < n && procs[idx].arrival <= time)
        queue[rear++] = idx++;
    
    while (front != rear) {
        int i = queue[front++];
        int exec = (rem[i] < quantum) ? rem[i] : quantum;
        
        // Record gantt: procs[i] runs from time to time+exec
        time += exec;
        rem[i] -= exec;
        
        while (idx < n && procs[idx].arrival <= time)
            queue[rear++] = idx++;
        
        if (rem[i] > 0) queue[rear++] = i;
        else {
            procs[i].completion = time;
            procs[i].turnaround = time - procs[i].arrival;
            procs[i].waiting = procs[i].turnaround - procs[i].burst;
        }
    }
}`,
    },
  },
  {
    id: 'priority-np',
    name: 'Priority',
    fullName: 'Priority Scheduling (Non-Preemptive)',
    type: 'Non-Preemptive',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    color: '#F59E0B',
    tag: 'Priority-Based',
    hasPriority: true,
    hasQuantum: false,
    description: 'Each process has a priority. The process with the highest priority (lowest number) in the ready queue is selected. Once running, it executes to completion without preemption.',
    howItWorks: [
      'Each process is assigned a static priority number',
      'At each scheduling point, all arrived processes are scanned',
      'Process with lowest priority number (highest priority) wins',
      'Runs to completion — no preemption',
    ],
    pros: [
      'Important tasks get CPU faster',
      'Simple to understand and implement',
      'Useful for real-time systems with known priorities',
    ],
    cons: [
      'Starvation of low-priority processes',
      'Requires aging to prevent indefinite postponement',
      'Priority assignment can be subjective',
    ],
    realWorld: [
      'OS kernel threads vs user threads',
      'Real-time systems with static priority assignment',
      'Network QoS — high-priority packet forwarding',
      'Hospital triage systems',
    ],
    pseudocode: `procedure PriorityNonPreemptive(processes):
  time ← 0
  done ← empty set
  
  while done ≠ all processes:
    ready ← {P | P.arrival ≤ time AND P ∉ done}
    
    if ready is empty:
      time ← next arrival time
      continue
    
    P ← process in ready with minimum priority number
    execute P for P.burst_time units
    time ← time + P.burst_time
    done.add(P)`,
    implementation: {
      javascript: `function priorityNP(processes) {
  const procs = [...processes];
  let time = 0;
  const done = new Set();
  const result = [];
  
  while (done.size < procs.length) {
    const ready = procs.filter(
      p => p.arrival <= time && !done.has(p.pid)
    );
    if (!ready.length) {
      time = Math.min(...procs
        .filter(p => !done.has(p.pid)).map(p => p.arrival));
      continue;
    }
    // Lower number = higher priority
    ready.sort((a, b) => a.priority - b.priority);
    const p = ready[0];
    result.push({pid: p.pid, start: time, end: time + p.burst});
    time += p.burst;
    done.add(p.pid);
  }
  return result;
}`,
      python: `def priority_np(processes):
    procs = list(processes)
    time, done, result = 0, set(), []
    
    while len(done) < len(procs):
        ready = [p for p in procs
                 if p['arrival'] <= time and p['pid'] not in done]
        if not ready:
            time = min(p['arrival'] for p in procs
                      if p['pid'] not in done)
            continue
        
        p = min(ready, key=lambda x: x['priority'])
        result.append({'pid': p['pid'],
                       'start': time, 'end': time + p['burst']})
        time += p['burst']
        done.add(p['pid'])
    return result`,
      c: `void priority_np(Process procs[], int n) {
    int time = 0, done_arr[MAX] = {0}, completed = 0;
    
    while (completed < n) {
        int sel = -1, minPri = INT_MAX;
        for (int i = 0; i < n; i++) {
            if (!done_arr[i] && procs[i].arrival <= time
                && procs[i].priority < minPri) {
                minPri = procs[i].priority;
                sel = i;
            }
        }
        if (sel == -1) { time++; continue; }
        
        procs[sel].start = time;
        time += procs[sel].burst;
        procs[sel].completion = time;
        done_arr[sel] = 1;
        completed++;
    }
}`,
    },
  },
  {
    id: 'priority-p',
    name: 'Priority (P)',
    fullName: 'Priority Scheduling (Preemptive)',
    type: 'Preemptive',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    color: '#EF4444',
    tag: 'Preemptive',
    hasPriority: true,
    hasQuantum: false,
    description: 'Like priority scheduling but the CPU is preempted whenever a new process with higher priority arrives. The current process is paused and placed back in the ready queue.',
    howItWorks: [
      'CPU continuously checks for higher priority arrivals',
      'If a new process has higher priority, current is preempted',
      'Preempted process resumes from where it left off later',
      'Aging can be added to prevent starvation',
    ],
    pros: [
      'Critical tasks get CPU immediately when they arrive',
      'Better response time for high-priority work',
      'Foundation for real-time scheduling',
    ],
    cons: [
      'Severe starvation of low-priority processes',
      'High context switching overhead',
      'Complex to implement correctly',
    ],
    realWorld: [
      'Linux kernel preemptible scheduler',
      'Windows priority classes (Realtime, High, Normal, Idle)',
      'RTOS schedulers (FreeRTOS, VxWorks)',
      'Interrupt handling — hardware interrupts preempt processes',
    ],
    pseudocode: `procedure PriorityPreemptive(processes):
  time ← 0
  remaining[P] ← P.burst for all P
  
  while not all complete:
    ready ← {P | P.arrival ≤ time AND remaining[P] > 0}
    if empty: time++; continue
    
    P ← process with minimum priority number in ready
    execute P for 1 time unit
    remaining[P]--
    time++
    if remaining[P] = 0: mark complete`,
    implementation: {
      javascript: `function priorityPreemptive(processes) {
  const procs = processes.map(p => ({...p, rem: p.burst}));
  const gantt = [];
  let time = 0;
  const done = new Set();
  
  while (done.size < procs.length) {
    const ready = procs.filter(
      p => p.arrival <= time && !done.has(p.pid) && p.rem > 0
    );
    if (!ready.length) { time++; continue; }
    
    ready.sort((a, b) => a.priority - b.priority);
    const p = ready[0];
    const last = gantt[gantt.length - 1];
    if (last?.pid === p.pid) last.end++;
    else gantt.push({pid: p.pid, start: time, end: time + 1});
    
    p.rem--;
    if (p.rem === 0) done.add(p.pid);
    time++;
  }
  return gantt;
}`,
      python: `def priority_preemptive(processes):
    procs = [{**p, 'rem': p['burst']} for p in processes]
    gantt, time = [], 0
    done = set()
    
    while len(done) < len(procs):
        ready = [p for p in procs
                 if p['arrival'] <= time and p['pid'] not in done
                 and p['rem'] > 0]
        if not ready:
            time += 1; continue
        
        p = min(ready, key=lambda x: x['priority'])
        if gantt and gantt[-1]['pid'] == p['pid']:
            gantt[-1]['end'] += 1
        else:
            gantt.append({'pid': p['pid'],
                         'start': time, 'end': time + 1})
        p['rem'] -= 1
        if p['rem'] == 0: done.add(p['pid'])
        time += 1
    return gantt`,
      c: `// Preemptive priority: pick highest priority every tick
void priority_preemptive(Process procs[], int n) {
    int rem[MAX], time = 0, done = 0;
    for (int i = 0; i < n; i++) rem[i] = procs[i].burst;
    
    while (done < n) {
        int sel = -1, minPri = INT_MAX;
        for (int i = 0; i < n; i++) {
            if (procs[i].arrival <= time && rem[i] > 0
                && procs[i].priority < minPri) {
                minPri = procs[i].priority;
                sel = i;
            }
        }
        if (sel == -1) { time++; continue; }
        
        rem[sel]--;
        time++;
        if (rem[sel] == 0) {
            procs[sel].completion = time;
            done++;
        }
    }
}`,
    },
  },
  {
    id: 'mlfq',
    name: 'MLFQ',
    fullName: 'Multilevel Feedback Queue',
    type: 'Adaptive',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    color: '#EC4899',
    tag: 'Adaptive',
    hasPriority: false,
    hasQuantum: true,
    defaultQuantum: 4,
    description: 'Multiple queues with different priority levels and time quanta. Processes start in the highest-priority queue and are demoted to lower queues if they use their entire quantum. This naturally separates I/O-bound and CPU-bound processes.',
    howItWorks: [
      'New processes enter Queue 0 (highest priority, small quantum)',
      'If a process uses its full quantum, it drops to Q1',
      'Q1 has a larger quantum; if exhausted, process drops to Q2',
      'Q2 is FCFS — CPU-bound jobs settle here',
      'I/O-bound processes (short bursts) stay in high queues',
    ],
    pros: [
      'Automatically adapts to process behavior',
      'Short interactive jobs get fast response',
      'CPU-bound jobs still make progress (low priority)',
      'No need to know burst times in advance',
      'Used in real OS implementations',
    ],
    cons: [
      'Complex to configure (number of queues, quanta, aging)',
      'Starvation possible without aging',
      'Overhead of maintaining multiple queues',
    ],
    realWorld: [
      'Basis of Windows NT/2000/XP scheduler',
      'BSD Unix scheduler design',
      'macOS kernel thread scheduler inspiration',
      'Java thread priority levels map loosely to this model',
    ],
    pseudocode: `procedure MLFQ(processes, quantums=[4,8,16]):
  queues ← [Q0, Q1, Q2]  // highest to lowest priority
  
  for each new process P:
    enqueue P into Q0
  
  loop:
    for level in [0, 1, 2]:
      if queues[level] is not empty:
        P ← dequeue from queues[level]
        q ← quantums[level]
        execute P for min(q, P.remaining) units
        
        if P.remaining = 0: done
        else: enqueue P into queues[min(level+1, 2)]
        break  // restart from highest priority queue`,
    implementation: {
      javascript: `function mlfq(processes, quantums = [4, 8, 16]) {
  const procs = processes.map(p => ({...p, rem: p.burst, lvl: 0}));
  const queues = [[], [], []];
  const gantt = [];
  let time = 0;
  const sorted = [...procs].sort((a,b) => a.arrival - b.arrival);
  let idx = 0;
  const done = new Set();
  
  const enqueue = () => {
    while (idx < sorted.length && sorted[idx].arrival <= time)
      queues[0].push(sorted[idx++]);
  };
  enqueue();
  
  while (done.size < procs.length) {
    let ran = false;
    for (let lvl = 0; lvl < 3; lvl++) {
      if (!queues[lvl].length) continue;
      const p = queues[lvl].shift();
      const exec = Math.min(quantums[lvl], p.rem);
      gantt.push({pid: p.pid, start: time, end: time+exec, level: lvl});
      time += exec; p.rem -= exec;
      enqueue();
      if (p.rem > 0) queues[Math.min(lvl+1, 2)].push(p);
      else done.add(p.pid);
      ran = true; break;
    }
    if (!ran && idx < sorted.length) {
      time = sorted[idx].arrival; enqueue();
    }
  }
  return gantt;
}`,
      python: `from collections import deque

def mlfq(processes, quantums=(4, 8, 16)):
    procs = [{**p, 'rem': p['burst'], 'lvl': 0} for p in processes]
    queues = [deque(), deque(), deque()]
    gantt, time, idx = [], 0, 0
    done = set()
    sorted_p = sorted(procs, key=lambda x: x['arrival'])
    
    def enqueue():
        nonlocal idx
        while idx < len(sorted_p) and sorted_p[idx]['arrival'] <= time:
            queues[0].append(sorted_p[idx]); idx += 1
    
    enqueue()
    while len(done) < len(procs):
        ran = False
        for lvl in range(3):
            if not queues[lvl]: continue
            p = queues[lvl].popleft()
            exec_t = min(quantums[lvl], p['rem'])
            gantt.append({'pid': p['pid'], 'start': time,
                         'end': time + exec_t, 'level': lvl})
            time += exec_t; p['rem'] -= exec_t
            enqueue()
            if p['rem'] > 0: queues[min(lvl+1, 2)].append(p)
            else: done.add(p['pid'])
            ran = True; break
        if not ran and idx < len(sorted_p):
            time = sorted_p[idx]['arrival']; enqueue()
    return gantt`,
      c: `// MLFQ with 3 levels and configurable quanta
#define LEVELS 3
int quantums[LEVELS] = {4, 8, 16};

void mlfq(Process procs[], int n) {
    // Each level is a simple array-based queue
    int queues[LEVELS][MAX], heads[LEVELS]={0}, tails[LEVELS]={0};
    int rem[MAX], time = 0, done = 0;
    
    for (int i = 0; i < n; i++) rem[i] = procs[i].burst;
    // Sort and seed queue 0 with t=0 arrivals
    // (implementation detail: sort procs by arrival first)
    
    while (done < n) {
        int ran = 0;
        for (int lvl = 0; lvl < LEVELS && !ran; lvl++) {
            if (heads[lvl] == tails[lvl]) continue;
            int i = queues[lvl][heads[lvl]++];
            int exec = (rem[i] < quantums[lvl]) 
                       ? rem[i] : quantums[lvl];
            time += exec; rem[i] -= exec;
            
            // Enqueue new arrivals into Q0
            // ...
            
            if (rem[i] > 0) {
                int nextLvl = (lvl+1 < LEVELS) ? lvl+1 : lvl;
                queues[nextLvl][tails[nextLvl]++] = i;
            } else { done++; procs[i].completion = time; }
            ran = 1;
        }
    }
}`,
    },
  },
];

export const getAlgorithm = (id) => algorithms.find(a => a.id === id);

export const DEFAULT_PROCESSES = [
  { pid: 'P1', arrival: 0, burst: 5, priority: 2, color: PROCESS_COLORS[0] },
  { pid: 'P2', arrival: 1, burst: 3, priority: 1, color: PROCESS_COLORS[1] },
  { pid: 'P3', arrival: 2, burst: 8, priority: 3, color: PROCESS_COLORS[2] },
  { pid: 'P4', arrival: 3, burst: 2, priority: 2, color: PROCESS_COLORS[3] },
];
