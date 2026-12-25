import { FLOW_SHOP_SEQUENCE, FLOW_SHOP_TIMES, FTP_SESSION, PATH_MAP, PATH_ROUTE } from '../data/coverSamples';

const JOB_COLORS = ['var(--accent)', 'var(--ink)', 'var(--muted)'];

/** When each job starts on each machine, given the sequence. */
function schedule() {
  const finish = FLOW_SHOP_TIMES.map(() => 0);
  const slots: { job: number; machine: number; start: number; length: number }[] = [];
  for (const job of FLOW_SHOP_SEQUENCE) {
    let ready = 0;
    FLOW_SHOP_TIMES.forEach((times, machine) => {
      const length = times[job - 1] ?? 0;
      const start = Math.max(ready, finish[machine] ?? 0);
      ready = start + length;
      finish[machine] = ready;
      slots.push({ job, machine, start, length });
    });
  }
  return { slots, makespan: Math.max(...finish) };
}

const { slots, makespan } = schedule();

/** Gantt chart: one row per machine, one bar per job. */
export function ScheduleCover() {
  return (
    <div className="flex size-full flex-col gap-3 p-5" aria-hidden="true">
      <svg viewBox={`0 0 ${makespan} 500`} preserveAspectRatio="none" className="min-h-0 w-full grow">
        {slots.map(({ job, machine, start, length }) => (
          <rect
            key={`${job}-${machine}`}
            x={start + 1.5}
            y={machine * 100 + 10}
            width={Math.max(1, length - 3)}
            height={80}
            fill={JOB_COLORS[FLOW_SHOP_SEQUENCE.indexOf(job) % JOB_COLORS.length]}
          />
        ))}
      </svg>
      <p className="flex justify-between font-mono text-[0.7rem] text-muted">
        <span>n=20 m=5</span>
        <span>Cmax={makespan}</span>
      </p>
    </div>
  );
}

const CELL = 20;
const terrain = (cost: number) => (cost === 8 ? 0.42 : cost === 5 ? 0.24 : 0.1);

/** Map with the walls, the terrain costs and the best route. */
export function PathCover() {
  const points = PATH_ROUTE.map(([row, column]) => [(column + 0.5) * CELL, (row + 0.5) * CELL] as const);
  const ends = [points[0], points.at(-1)];
  return (
    <svg viewBox={`-1 -1 ${11 * CELL + 2} ${10 * CELL + 2}`} className="size-full p-5" aria-hidden="true">
      {PATH_MAP.flatMap((cells, row) =>
        cells.map((cost, column) => (
          <rect
            key={`${row}-${column}`}
            x={column * CELL + 1}
            y={row * CELL + 1}
            width={CELL - 2}
            height={CELL - 2}
            rx={2}
            fill={cost === -1 ? 'var(--ink)' : 'var(--muted)'}
            opacity={cost === -1 ? 1 : terrain(cost)}
          />
        )),
      )}
      <polyline
        points={points.map((point) => point.join()).join(' ')}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {ends.map(
        (point) => point && <circle key={point.join()} cx={point[0]} cy={point[1]} r={7} fill="var(--accent)" />,
      )}
    </svg>
  );
}

const BLOCKS = [0, 1, 2];

/** CBC mode: each encrypted block feeds the next one. */
export function CbcCover() {
  return (
    <svg viewBox="0 0 480 300" className="size-full font-mono text-[17px]" textAnchor="middle" aria-hidden="true">
      <g fill="none" stroke="var(--muted)" strokeWidth={2}>
        {BLOCKS.map((block) => {
          const x = 110 + block * 135;
          return (
            <g key={block}>
              <path d={`M${x} 70V91M${x} 117V142M${x} 186V220`} />
              <circle cx={x} cy={104} r={13} />
              <path d={`M${x - 13} 104h26M${x} 91v26`} />
              {block < 2 && <path d={`M${x} 203H${x + 67}V104H${x + 122}`} stroke="var(--accent)" strokeWidth={3} />}
            </g>
          );
        })}
        <path d="M56 104H97" stroke="var(--accent)" strokeWidth={3} />
      </g>
      <text x={36} y={110} fill="var(--ink)">
        IV
      </text>
      {BLOCKS.map((block) => {
        const x = 110 + block * 135;
        return (
          <g key={block}>
            <rect x={x - 37} y={34} width={74} height={36} rx={5} fill="var(--line)" />
            <text x={x} y={58} fill="var(--ink)">{`P${block + 1}`}</text>
            <rect x={x - 37} y={142} width={74} height={44} rx={5} fill="var(--ink)" />
            <text x={x} y={170} fill="var(--bg)">
              AES
            </text>
            <rect x={x - 37} y={220} width={74} height={36} rx={5} fill="var(--accent)" />
            <text x={x} y={244} fill="var(--on-accent)">{`C${block + 1}`}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function FtpSessionCover() {
  return (
    <div className="size-full px-5 pt-5" aria-hidden="true">
      <pre className="h-full overflow-hidden rounded-t-lg border border-b-0 border-line bg-bg p-4 font-mono text-[0.68rem] leading-relaxed text-muted">
        {FTP_SESSION.split('\n').map((line) => (
          <span key={line} className={`block ${line.startsWith('C') ? 'text-accent' : ''}`}>
            {line}
          </span>
        ))}
      </pre>
    </div>
  );
}
