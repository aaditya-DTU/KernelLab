import { useState } from 'react';
import { CodeBlock } from '../components/ui';

const implementations = [
  {
    title: 'Process & PCB Structures',
    description: 'The foundational data structures every scheduler needs.',
    tabs: {
      javascript: `// Process representation used throughout this app
const createProcess = (pid, arrival, burst, priority, color) => ({
  pid,
  arrival,   // when process arrives in ready queue
  burst,     // total CPU time needed
  priority,  // lower = higher priority (for priority algos)
  color,     // for visualization
});

// Results after scheduling
const createResult = (proc, start, completion) => ({
  ...proc,
  start,
  completion,
  turnaround: completion - proc.arrival,       // CT - AT
  waiting:    completion - proc.arrival - proc.burst,  // TAT - BT
  response:   start - proc.arrival,            // first CPU time - AT
});`,
      python: `from dataclasses import dataclass, field
from typing import Optional

@dataclass
class Process:
    pid: str
    arrival: int
    burst: int
    priority: int = 1
    remaining: int = field(init=False)
    
    def __post_init__(self):
        self.remaining = self.burst

@dataclass  
class Result:
    pid: str
    arrival: int
    burst: int
    start: int
    completion: int
    
    @property
    def turnaround(self): return self.completion - self.arrival
    
    @property
    def waiting(self): return self.turnaround - self.burst
    
    @property
    def response(self): return self.start - self.arrival`,
      c: `#include <stdio.h>
#include <stdlib.h>

#define MAX_PROCS 64

typedef struct {
    char pid[8];
    int  arrival;
    int  burst;
    int  priority;
    int  remaining;   // for preemptive algos
    
    // Results (filled after scheduling)
    int  start;
    int  completion;
    int  turnaround;
    int  waiting;
    int  response;
} Process;

// Comparison functions for qsort
int cmp_arrival(const void *a, const void *b) {
    return ((Process*)a)->arrival - ((Process*)b)->arrival;
}
int cmp_burst(const void *a, const void *b) {
    return ((Process*)a)->burst - ((Process*)b)->burst;
}
int cmp_priority(const void *a, const void *b) {
    return ((Process*)a)->priority - ((Process*)b)->priority;
}`,
    },
  },
  {
    title: 'Gantt Chart Output',
    description: 'Produce a visual timeline from scheduling results.',
    tabs: {
      javascript: `// Generate text Gantt chart from gantt array
function printGantt(gantt) {
  const totalTime = gantt[gantt.length - 1].end;
  
  // Top bar
  let bar = '|';
  let timeline = ' ';
  
  for (const slot of gantt) {
    const width = (slot.end - slot.start);
    const label = slot.pid.padStart(Math.ceil(width / 2))
                         .padEnd(width);
    bar += label + '|';
    timeline += String(slot.start).padEnd(width + 1);
  }
  timeline += totalTime;
  
  console.log(bar);
  console.log(timeline);
}

// Example output:
// |  P1  |P2| P3  |  P4  |
//  0      5  7    12     18`,
      python: `def print_gantt(gantt: list[dict]) -> None:
    """Print ASCII Gantt chart to stdout."""
    total = gantt[-1]['end']
    
    bar = '|'
    timeline = ' '
    
    for slot in gantt:
        width = slot['end'] - slot['start']
        label = slot['pid'].center(max(width, 3))
        bar += label + '|'
        timeline += str(slot['start']).ljust(len(label) + 1)
    
    timeline += str(total)
    
    print('─' * len(bar))
    print(bar)
    print('─' * len(bar))
    print(timeline)

def print_metrics(results: list) -> None:
    """Print per-process metrics table."""
    print(f"{'PID':<6}{'AT':<6}{'BT':<6}{'CT':<6}{'TAT':<6}{'WT':<6}{'RT':<6}")
    print('-' * 42)
    for r in results:
        print(f"{r.pid:<6}{r.arrival:<6}{r.burst:<6}"
              f"{r.completion:<6}{r.turnaround:<6}"
              f"{r.waiting:<6}{r.response:<6}")
    
    avg_tat = sum(r.turnaround for r in results) / len(results)
    avg_wt  = sum(r.waiting   for r in results) / len(results)
    print(f"\\nAvg Turnaround: {avg_tat:.2f}")
    print(f"Avg Waiting:    {avg_wt:.2f}")`,
      c: `void print_gantt(int pids[], int starts[], int n) {
    // pids[] = process index per slot, starts[] = start times
    printf("\\nGantt Chart:\\n|");
    for (int i = 0; i < n; i++) {
        int width = starts[i+1] - starts[i];
        for (int j = 0; j < width/2; j++) printf(" ");
        printf("P%d", pids[i]);
        for (int j = 0; j < (width - width/2 - 1); j++) printf(" ");
        printf("|");
    }
    printf("\\n%d", starts[0]);
    for (int i = 0; i < n; i++) {
        int width = starts[i+1] - starts[i];
        for (int j = 0; j < width; j++) printf(" ");
        printf("%d", starts[i+1]);
    }
    printf("\\n");
}

void print_metrics(Process procs[], int n) {
    printf("\\n%-6s%-6s%-6s%-6s%-6s%-6s\\n",
           "PID","AT","BT","TAT","WT","RT");
    printf("%-36s\\n", "------------------------------------");
    float sum_tat = 0, sum_wt = 0;
    for (int i = 0; i < n; i++) {
        printf("%-6s%-6d%-6d%-6d%-6d%-6d\\n",
            procs[i].pid, procs[i].arrival, procs[i].burst,
            procs[i].turnaround, procs[i].waiting, procs[i].response);
        sum_tat += procs[i].turnaround;
        sum_wt  += procs[i].waiting;
    }
    printf("\\nAvg TAT: %.2f  Avg WT: %.2f\\n",
           sum_tat/n, sum_wt/n);
}`,
    },
  },
  {
    title: 'Priority Queue (Min-Heap)',
    description: 'Efficient O(log n) ready queue for SJF and Priority scheduling.',
    tabs: {
      javascript: `class MinHeap {
  constructor(compareFn) {
    this.heap = [];
    this.compare = compareFn; // returns negative if a < b (higher priority)
  }

  push(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._sinkDown(0);
    }
    return top;
  }

  peek() { return this.heap[0]; }
  size() { return this.heap.length; }

  _bubbleUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(this.heap[i], this.heap[parent]) < 0) {
        [this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]];
        i = parent;
      } else break;
    }
  }

  _sinkDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const l = 2*i+1, r = 2*i+2;
      if (l < n && this.compare(this.heap[l], this.heap[smallest]) < 0) smallest = l;
      if (r < n && this.compare(this.heap[r], this.heap[smallest]) < 0) smallest = r;
      if (smallest !== i) {
        [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
        i = smallest;
      } else break;
    }
  }
}

// Usage for SJF:
const pq = new MinHeap((a, b) => a.burst - b.burst);
pq.push({ pid: 'P1', burst: 5 });
pq.push({ pid: 'P2', burst: 2 });
console.log(pq.pop()); // { pid: 'P2', burst: 2 }`,
      python: `import heapq

class PriorityQueue:
    """Min-heap based priority queue for scheduling."""
    
    def __init__(self):
        self._heap = []
        self._counter = 0  # tiebreaker for equal priorities
    
    def push(self, proc, key):
        """Push process with given key (lower = higher priority)."""
        # (key, counter, process) — counter breaks ties FIFO
        heapq.heappush(self._heap, (key, self._counter, proc))
        self._counter += 1
    
    def pop(self):
        """Pop and return the highest-priority process."""
        _, _, proc = heapq.heappop(self._heap)
        return proc
    
    def peek(self):
        return self._heap[0][2] if self._heap else None
    
    def __len__(self):
        return len(self._heap)

# Usage for SJF:
pq = PriorityQueue()
pq.push({'pid': 'P1', 'burst': 5}, key=5)
pq.push({'pid': 'P2', 'burst': 2}, key=2)
print(pq.pop())  # {'pid': 'P2', 'burst': 2}`,
      c: `// Min-heap for Process scheduling
typedef struct {
    int   key;        // sort key (burst time, priority, etc.)
    int   tiebreak;   // arrival time as tiebreaker
    int   proc_idx;   // index into process array
} HeapNode;

HeapNode heap[MAX_PROCS];
int heap_size = 0;

void heap_push(int key, int tiebreak, int idx) {
    int i = heap_size++;
    heap[i] = (HeapNode){key, tiebreak, idx};
    // Bubble up
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[p].key > heap[i].key ||
           (heap[p].key == heap[i].key && heap[p].tiebreak > heap[i].tiebreak)) {
            HeapNode tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
            i = p;
        } else break;
    }
}

HeapNode heap_pop() {
    HeapNode top = heap[0];
    heap[0] = heap[--heap_size];
    // Sink down
    int i = 0;
    while (1) {
        int s = i, l = 2*i+1, r = 2*i+2;
        if (l < heap_size && heap[l].key < heap[s].key) s = l;
        if (r < heap_size && heap[r].key < heap[s].key) s = r;
        if (s != i) {
            HeapNode tmp = heap[s]; heap[s] = heap[i]; heap[i] = tmp;
            i = s;
        } else break;
    }
    return top;
}`,
    },
  },
  {
    title: 'Metrics Calculator',
    description: 'Compute all standard scheduling metrics from raw results.',
    tabs: {
      javascript: `function computeMetrics(processes, gantt) {
  return processes.map(p => {
    const slots = gantt.filter(g => g.pid === p.pid);
    if (!slots.length) return null;
    
    const firstStart    = slots[0].start;
    const completionTime = slots.at(-1).end;
    const turnaroundTime = completionTime - p.arrival;
    const waitingTime    = turnaroundTime - p.burst;
    const responseTime   = firstStart - p.arrival;
    
    return { pid: p.pid, completionTime, turnaroundTime, waitingTime, responseTime };
  }).filter(Boolean);
}

function computeAverages(metrics) {
  const n = metrics.length;
  const avg = key => (metrics.reduce((s, m) => s + m[key], 0) / n).toFixed(2);
  const totalTime = Math.max(...metrics.map(m => m.completionTime));
  const totalBurst = metrics.reduce((s, p) => s + p.burst, 0); // need processes
  
  return {
    avgWaiting:      +avg('waitingTime'),
    avgTurnaround:   +avg('turnaroundTime'),
    avgResponse:     +avg('responseTime'),
    // cpuUtilization requires total burst from processes array
  };
}`,
      python: `from statistics import mean

def compute_metrics(processes: list, gantt: list) -> list[dict]:
    results = []
    for p in processes:
        slots = [g for g in gantt if g['pid'] == p['pid']]
        if not slots: continue
        
        first_start    = slots[0]['start']
        completion     = slots[-1]['end']
        turnaround     = completion - p['arrival']
        waiting        = turnaround - p['burst']
        response       = first_start - p['arrival']
        
        results.append({
            'pid': p['pid'],
            'completion': completion,
            'turnaround': turnaround,
            'waiting':    waiting,
            'response':   response,
        })
    return results

def compute_averages(metrics: list, processes: list) -> dict:
    total_time  = max(m['completion'] for m in metrics)
    total_burst = sum(p['burst'] for p in processes)
    
    return {
        'avg_waiting':     round(mean(m['waiting']    for m in metrics), 2),
        'avg_turnaround':  round(mean(m['turnaround'] for m in metrics), 2),
        'avg_response':    round(mean(m['response']   for m in metrics), 2),
        'cpu_utilization': round(total_burst / total_time * 100, 1),
        'throughput':      round(len(metrics) / total_time, 3),
    }`,
      c: `void compute_metrics(Process procs[], int n,
                        GanttSlot gantt[], int g_len) {
    for (int i = 0; i < n; i++) {
        // Find first and last gantt slot for this process
        int first_start = -1, last_end = -1;
        for (int j = 0; j < g_len; j++) {
            if (gantt[j].pid_idx == i) {
                if (first_start < 0) first_start = gantt[j].start;
                last_end = gantt[j].end;
            }
        }
        if (first_start < 0) continue;
        
        procs[i].completion = last_end;
        procs[i].turnaround = last_end - procs[i].arrival;
        procs[i].waiting    = procs[i].turnaround - procs[i].burst;
        procs[i].response   = first_start - procs[i].arrival;
    }
}

void print_averages(Process procs[], int n) {
    float sum_tat = 0, sum_wt = 0, sum_rt = 0;
    int total_burst = 0, total_time = 0;
    
    for (int i = 0; i < n; i++) {
        sum_tat += procs[i].turnaround;
        sum_wt  += procs[i].waiting;
        sum_rt  += procs[i].response;
        total_burst += procs[i].burst;
        if (procs[i].completion > total_time)
            total_time = procs[i].completion;
    }
    printf("Avg Turnaround: %.2f\\n", sum_tat / n);
    printf("Avg Waiting:    %.2f\\n", sum_wt  / n);
    printf("Avg Response:   %.2f\\n", sum_rt  / n);
    printf("CPU Utilization: %.1f%%\\n", (float)total_burst/total_time*100);
}`,
    },
  },
];

export default function Implementation() {
  const [langMap, setLangMap] = useState({});

  const getLang = (i) => langMap[i] || 'javascript';
  const setLang = (i, lang) => setLangMap(m => ({ ...m, [i]: lang }));

  return (
    <div className="min-h-screen bg-navy-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="section-label mb-1">Code</div>
          <h1 className="text-3xl font-bold font-mono text-blue-frost">Implementation</h1>
          <p className="text-blue-ice/50 mt-2 text-sm max-w-xl">
            Production-ready implementations of every scheduler and supporting utility in JavaScript, Python, and C.
          </p>
        </div>

        <div className="space-y-8">
          {implementations.map((impl, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="px-6 py-4 border-b border-navy-700/40">
                <h2 className="font-mono font-bold text-blue-frost text-lg">{impl.title}</h2>
                <p className="text-blue-ice/50 text-sm mt-0.5">{impl.description}</p>
              </div>
              <div className="p-6">
                {/* Lang tabs */}
                <div className="flex gap-1 mb-4 bg-navy-950 p-1 rounded-lg border border-navy-700/50 w-fit">
                  {Object.keys(impl.tabs).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLang(i, lang)}
                      className={`px-4 py-1.5 rounded-md text-xs font-mono font-medium transition-all duration-150
                        ${getLang(i) === lang
                          ? 'bg-blue-accent/20 text-blue-frost border border-blue-accent/30'
                          : 'text-blue-ice/40 hover:text-blue-ice/70'
                        }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <CodeBlock
                  key={getLang(i)}
                  code={impl.tabs[getLang(i)]}
                  language={getLang(i) === 'c' ? 'c' : getLang(i)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
