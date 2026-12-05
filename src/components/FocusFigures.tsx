// Isometric projection helpers (30deg axonometric, matching betascale-hero.svg)
function isoPoint(
  u: number,
  v: number,
  z: number,
  cx = 140,
  cy = 128
): [number, number] {
  const x = cx + (u - v) * 0.8660254;
  const y = cy + (u + v) * 0.5 - z;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function pts(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

/** FIG 0.1 — Research: 3 transparent isometric planes with neural network & branching violet reasoning path */
export function ResearchFigure() {
  const cx = 140;
  const cy = 144;

  const planes = [
    { z: -12, stroke: "#5D6270", inner: "#2C3036", fillOp: 0.45 },
    { z: 32, stroke: "#8E94A3", inner: "#383C45", fillOp: 0.55 },
    { z: 76, stroke: "#D6DAE4", inner: "#4A4E59", fillOp: 0.65 },
  ];

  // Neural network nodes across the 3 planes
  const b0 = isoPoint(-36, -24, -12, cx, cy);
  const b1 = isoPoint(8, -36, -12, cx, cy);
  const b2 = isoPoint(34, 18, -12, cx, cy);
  const b3 = isoPoint(-20, 32, -12, cx, cy);

  const m0 = isoPoint(-40, -10, 32, cx, cy);
  const m1 = isoPoint(-4, -26, 32, cx, cy);
  const m2 = isoPoint(14, 12, 32, cx, cy);
  const m3 = isoPoint(42, -14, 32, cx, cy);

  const t0 = isoPoint(-32, -26, 76, cx, cy);
  const t1 = isoPoint(18, -32, 76, cx, cy);
  const t2 = isoPoint(34, 24, 76, cx, cy);
  const t3 = isoPoint(-18, 28, 76, cx, cy);

  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[320px] block select-none"
    >
      {/* Background neural connections */}
      <g stroke="#3C404A" strokeWidth="1">
        <line x1={b0[0]} y1={b0[1]} x2={m0[0]} y2={m0[1]} />
        <line x1={b1[0]} y1={b1[1]} x2={m3[0]} y2={m3[1]} />
        <line x1={b2[0]} y1={b2[1]} x2={m2[0]} y2={m2[1]} />
        <line x1={m0[0]} y1={m0[1]} x2={t0[0]} y2={t0[1]} />
        <line x1={m3[0]} y1={m3[1]} x2={t1[0]} y2={t1[1]} />
        <line x1={m2[0]} y1={m2[1]} x2={t2[0]} y2={t2[1]} />
        <line x1={m0[0]} y1={m0[1]} x2={m1[0]} y2={m1[1]} />
        <line x1={m1[0]} y1={m1[1]} x2={m3[0]} y2={m3[1]} />
      </g>

      {/* Three translucent isometric planes */}
      {planes.map((p, i) => {
        const outer = [
          isoPoint(-66, -66, p.z, cx, cy),
          isoPoint(66, -66, p.z, cx, cy),
          isoPoint(66, 66, p.z, cx, cy),
          isoPoint(-66, 66, p.z, cx, cy),
        ];
        const inner = [
          isoPoint(-52, -52, p.z, cx, cy),
          isoPoint(52, -52, p.z, cx, cy),
          isoPoint(52, 52, p.z, cx, cy),
          isoPoint(-52, 52, p.z, cx, cy),
        ];
        return (
          <g key={i}>
            <polygon
              points={pts(outer)}
              fill="#0D0E13"
              fillOpacity={p.fillOp}
              stroke={p.stroke}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <polygon
              points={pts(inner)}
              stroke={p.inner}
              strokeWidth="0.9"
              strokeDasharray="3 4"
            />
          </g>
        );
      })}

      {/* Base & inactive nodes */}
      {[b0, b1, b2, m0, m3, t0].map(([x, y], idx) => (
        <circle
          key={idx}
          cx={x}
          cy={y}
          r="2.8"
          fill="#0B0C10"
          stroke="#767B89"
          strokeWidth="1.1"
        />
      ))}

      {/* Branching violet reasoning path (b3 -> m1 -> m2 -> t1 & t2, t3) */}
      <g stroke="#8C87FF" strokeOpacity="0.28" strokeWidth="1.3">
        <path d={`M ${b3[0]} ${b3[1]} L ${m1[0]} ${m1[1]} L ${m2[0]} ${m2[1]} L ${t2[0]} ${t2[1]}`} />
        <path d={`M ${m1[0]} ${m1[1]} L ${t1[0]} ${t1[1]}`} />
        <path d={`M ${m2[0]} ${m2[1]} L ${t3[0]} ${t3[1]}`} />
      </g>

      <g stroke="#8C87FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path
          d={`M ${b3[0]} ${b3[1]} L ${m1[0]} ${m1[1]} L ${m2[0]} ${m2[1]} L ${t2[0]} ${t2[1]}`}
          className="bs-nn-path bs-nn-path-main"
        />
        <path
          d={`M ${m1[0]} ${m1[1]} L ${t1[0]} ${t1[1]}`}
          className="bs-nn-path bs-nn-path-b1"
        />
        <path
          d={`M ${m2[0]} ${m2[1]} L ${t3[0]} ${t3[1]}`}
          className="bs-nn-path bs-nn-path-b2"
        />
      </g>

      {/* Reasoning path nodes */}
      <circle cx={b3[0]} cy={b3[1]} r="3.4" fill="#8C87FF" className="bs-nn-node bs-nn-node-0" />
      <circle cx={m1[0]} cy={m1[1]} r="3.4" fill="#8C87FF" className="bs-nn-node bs-nn-node-1" />
      <circle cx={m2[0]} cy={m2[1]} r="3.4" fill="#8C87FF" className="bs-nn-node bs-nn-node-2" />
      <circle cx={t1[0]} cy={t1[1]} r="3.2" fill="#B4B1FF" className="bs-nn-node bs-nn-node-3" />
      <circle cx={t3[0]} cy={t3[1]} r="3.2" fill="#B4B1FF" className="bs-nn-node bs-nn-node-3" />
      <circle
        cx={t2[0]}
        cy={t2[1]}
        r="7"
        stroke="#8C87FF"
        strokeWidth="1"
        className="bs-nn-apex-ring"
      />
      <circle cx={t2[0]} cy={t2[1]} r="3.6" fill="#8C87FF" className="bs-nn-node bs-nn-node-4" />
    </svg>
  );
}

/** FIG 0.2 — Engineering: Wireframe globe with surface server nodes & curved violet arcs */
export function EngineeringFigure() {
  const cx = 140;
  const cy = 120;
  const r = 88;

  // 5 surface server nodes on the front hemisphere
  const n1 = [96, 86];
  const n2 = [182, 78];
  const n3 = [142, 122];
  const n4 = [92, 152];
  const n5 = [186, 154];

  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[320px] block select-none"
    >
      {/* Solid dark sphere backdrop so rear details stay recessed */}
      <circle cx={cx} cy={cy} r={r} fill="#0A0B0F" />

      {/* Back hemisphere latitudes & meridians (faint) */}
      <g stroke="#2C3039" strokeWidth="1" strokeDasharray="3 4">
        <ellipse cx={cx} cy={cy - 44} rx="76" ry="18" />
        <ellipse cx={cx} cy={cy} rx="88" ry="26" />
        <ellipse cx={cx} cy={cy + 44} rx="76" ry="18" />
        <ellipse cx={cx} cy={cy} rx="34" ry={r} />
      </g>

      {/* Rotating meridian group (slow idle, turns slightly on hover) */}
      <g className="bs-globe-turn">
        {/* Front hemisphere meridians & latitudes */}
        <ellipse cx={cx} cy={cy} rx="58" ry={r} stroke="#4A4E59" strokeWidth="1" />
        <ellipse cx={cx} cy={cy} rx="22" ry={r} stroke="#6B7080" strokeWidth="1" />
        <path
          d={`M ${cx - 88} ${cy} A 88 26 0 0 0 ${cx + 88} ${cy}`}
          stroke="#8E94A3"
          strokeWidth="1.1"
        />
        <path
          d={`M ${cx - 76} ${cy - 44} A 76 18 0 0 0 ${cx + 76} ${cy - 44}`}
          stroke="#6B7080"
          strokeWidth="1"
        />
        <path
          d={`M ${cx - 76} ${cy + 44} A 76 18 0 0 0 ${cx + 76} ${cy + 44}`}
          stroke="#6B7080"
          strokeWidth="1"
        />

        {/* Curved link arcs between server nodes */}
        <g stroke="#8C87FF" strokeOpacity="0.28" strokeWidth="1.2">
          <path d={`M ${n1[0]} ${n1[1]} Q 140 60 ${n2[0]} ${n2[1]}`} />
          <path d={`M ${n1[0]} ${n1[1]} Q 112 114 ${n3[0]} ${n3[1]}`} />
          <path d={`M ${n3[0]} ${n3[1]} Q 170 108 ${n2[0]} ${n2[1]}`} />
          <path d={`M ${n4[0]} ${n4[1]} Q 116 146 ${n3[0]} ${n3[1]}`} />
          <path d={`M ${n3[0]} ${n3[1]} Q 168 148 ${n5[0]} ${n5[1]}`} />
        </g>

        {/* Travelling violet data packets along arcs */}
        <g stroke="#8C87FF" strokeWidth="1.7" strokeLinecap="round" className="bs-globe-packets">
          <path d={`M ${n1[0]} ${n1[1]} Q 140 60 ${n2[0]} ${n2[1]}`} />
          <path d={`M ${n1[0]} ${n1[1]} Q 112 114 ${n3[0]} ${n3[1]}`} />
          <path d={`M ${n3[0]} ${n3[1]} Q 170 108 ${n2[0]} ${n2[1]}`} />
          <path d={`M ${n4[0]} ${n4[1]} Q 116 146 ${n3[0]} ${n3[1]}`} />
          <path d={`M ${n3[0]} ${n3[1]} Q 168 148 ${n5[0]} ${n5[1]}`} />
        </g>

        {/* Surface server nodes */}
        {[n1, n2, n4, n5].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="5.5" fill="#0A0B0F" stroke="#D6DAE4" strokeWidth="1.2" />
            <circle cx={x} cy={y} r="2" fill="#D6DAE4" />
          </g>
        ))}

        {/* Primary hub server node (violet accent) */}
        <circle cx={n3[0]} cy={n3[1]} r="8" stroke="#8C87FF" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx={n3[0]} cy={n3[1]} r="5" fill="#1B1A30" stroke="#8C87FF" strokeWidth="1.4" />
        <circle cx={n3[0]} cy={n3[1]} r="2" fill="#B4B1FF" />
      </g>

      {/* Crisp outer globe rim */}
      <circle cx={cx} cy={cy} r={r} stroke="#D6DAE4" strokeWidth="1.3" />
    </svg>
  );
}

/** FIG 0.3 — Products: Exploded app window in 3 floating layers (Interface, Logic, Data) */
export function ProductsFigure() {
  const cx = 140;
  const cy = 144;

  const makeLayer = (z: number) =>
    pts([
      isoPoint(-68, -48, z, cx, cy),
      isoPoint(68, -48, z, cx, cy),
      isoPoint(68, 48, z, cx, cy),
      isoPoint(-68, 48, z, cx, cy),
    ]);

  // Data layer grid lines (z = -8)
  const d1 = [isoPoint(-52, -16, -8, cx, cy), isoPoint(52, -16, -8, cx, cy)];
  const d2 = [isoPoint(-52, 8, -8, cx, cy), isoPoint(52, 8, -8, cx, cy)];
  const d3 = [isoPoint(-52, 30, -8, cx, cy), isoPoint(52, 30, -8, cx, cy)];
  const dCol = [isoPoint(-16, -34, -8, cx, cy), isoPoint(-16, 38, -8, cx, cy)];

  // Logic layer code lines (z = 34)
  const codeLines = [
    { a: isoPoint(-50, -28, 34, cx, cy), b: isoPoint(12, -28, 34, cx, cy), accent: true, idx: 0 },
    { a: isoPoint(-42, -12, 34, cx, cy), b: isoPoint(44, -12, 34, cx, cy), accent: false, idx: 1 },
    { a: isoPoint(-42, 4, 34, cx, cy), b: isoPoint(28, 4, 34, cx, cy), accent: false, idx: 2 },
    { a: isoPoint(-50, 20, 34, cx, cy), b: isoPoint(36, 20, 34, cx, cy), accent: true, idx: 3 },
    { a: isoPoint(-50, 34, 34, cx, cy), b: isoPoint(4, 34, 34, cx, cy), accent: false, idx: 4 },
  ];

  // Interface layer UI chrome (z = 76)
  const headerBar = [isoPoint(-68, -32, 76, cx, cy), isoPoint(68, -32, 76, cx, cy)];
  const dot1 = isoPoint(-56, -40, 76, cx, cy);
  const dot2 = isoPoint(-46, -40, 76, cx, cy);
  const dot3 = isoPoint(-36, -40, 76, cx, cy);
  const sidebar = pts([
    isoPoint(-56, -22, 76, cx, cy),
    isoPoint(-20, -22, 76, cx, cy),
    isoPoint(-20, 36, 76, cx, cy),
    isoPoint(-56, 36, 76, cx, cy),
  ]);
  const mainPanel = pts([
    isoPoint(-10, -22, 76, cx, cy),
    isoPoint(56, -22, 76, cx, cy),
    isoPoint(56, 12, 76, cx, cy),
    isoPoint(-10, 12, 76, cx, cy),
  ]);
  const ctaBtn = pts([
    isoPoint(-10, 20, 76, cx, cy),
    isoPoint(24, 20, 76, cx, cy),
    isoPoint(24, 36, 76, cx, cy),
    isoPoint(-10, 36, 76, cx, cy),
  ]);

  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[320px] block select-none"
    >
      {/* Layer 1: Data (bottom) */}
      <g className="bs-prod-bottom">
        <polygon
          points={makeLayer(-8)}
          fill="#0D0E13"
          stroke="#6B7080"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <g stroke="#323640" strokeWidth="1">
          <line x1={d1[0][0]} y1={d1[0][1]} x2={d1[1][0]} y2={d1[1][1]} />
          <line x1={d2[0][0]} y1={d2[0][1]} x2={d2[1][0]} y2={d2[1][1]} />
          <line x1={d3[0][0]} y1={d3[0][1]} x2={d3[1][0]} y2={d3[1][1]} />
          <line x1={dCol[0][0]} y1={dCol[0][1]} x2={dCol[1][0]} y2={dCol[1][1]} />
        </g>
      </g>

      {/* Layer 2: Logic (middle — code lines) */}
      <g className="bs-prod-mid">
        <polygon
          points={makeLayer(34)}
          fill="#101218"
          fillOpacity="0.92"
          stroke="#9BA1B0"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {codeLines.map((line) => (
          <line
            key={line.idx}
            x1={line.a[0]}
            y1={line.a[1]}
            x2={line.b[0]}
            y2={line.b[1]}
            stroke={line.accent ? "#8C87FF" : "#8E94A3"}
            strokeWidth="1.6"
            strokeLinecap="round"
            className={`bs-prod-code bs-prod-code-${line.idx}`}
          />
        ))}
      </g>

      {/* Layer 3: Interface (top — app window) */}
      <g className="bs-prod-top">
        <polygon
          points={makeLayer(76)}
          fill="#14161D"
          fillOpacity="0.96"
          stroke="#E4E6EE"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line
          x1={headerBar[0][0]}
          y1={headerBar[0][1]}
          x2={headerBar[1][0]}
          y2={headerBar[1][1]}
          stroke="#3C404A"
          strokeWidth="1"
        />
        <circle cx={dot1[0]} cy={dot1[1]} r="1.8" fill="#6B7080" />
        <circle cx={dot2[0]} cy={dot2[1]} r="1.8" fill="#6B7080" />
        <circle cx={dot3[0]} cy={dot3[1]} r="1.8" fill="#6B7080" />
        <polygon points={sidebar} fill="#0D0E13" stroke="#4A4E59" strokeWidth="1" />
        <polygon points={mainPanel} fill="#0D0E13" stroke="#6B7080" strokeWidth="1" />
        <polygon points={ctaBtn} fill="#1B1A30" stroke="#8C87FF" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/** FIG 0.4 — Innovation: Atom-like form with 3 tilted orbit rings around a glowing violet core */
export function InnovationFigure() {
  const cx = 140;
  const cy = 120;

  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[320px] block select-none"
    >
      <defs>
        <radialGradient id="bs-atom-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8C87FF" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#7772E8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#7772E8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle glowing violet core aura */}
      <circle cx={cx} cy={cy} r="44" fill="url(#bs-atom-glow)" className="bs-atom-aura" />

      {/* Back orbit arcs (fainter) */}
      <g stroke="#3C404A" strokeWidth="1.1">
        <ellipse cx={cx} cy={cy} rx="98" ry="34" transform={`rotate(-30 ${cx} ${cy})`} />
        <ellipse cx={cx} cy={cy} rx="98" ry="34" transform={`rotate(30 ${cx} ${cy})`} />
        <ellipse cx={cx} cy={cy} rx="98" ry="34" transform={`rotate(90 ${cx} ${cy})`} />
      </g>

      {/* Orbit 1 (-30deg) with electron & trail */}
      <g transform={`rotate(-30 ${cx} ${cy})`}>
        <path
          d={`M ${cx - 98} ${cy} A 98 34 0 0 0 ${cx + 98} ${cy}`}
          stroke="#B8BDC9"
          strokeWidth="1.2"
        />
        <g className="bs-atom-orbit bs-atom-orbit-1">
          <path
            d={`M ${cx + 76} ${cy - 21} A 98 34 0 0 1 ${cx + 98} ${cy}`}
            stroke="#8C87FF"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="bs-atom-trail"
          />
          <circle cx={cx + 98} cy={cy} r="3.4" fill="#F7F8F8" stroke="#8C87FF" strokeWidth="1.2" />
        </g>
      </g>

      {/* Orbit 2 (+30deg) with electron & trail */}
      <g transform={`rotate(30 ${cx} ${cy})`}>
        <path
          d={`M ${cx - 98} ${cy} A 98 34 0 0 0 ${cx + 98} ${cy}`}
          stroke="#8E94A3"
          strokeWidth="1.2"
        />
        <g className="bs-atom-orbit bs-atom-orbit-2">
          <path
            d={`M ${cx - 76} ${cy + 21} A 98 34 0 0 1 ${cx - 98} ${cy}`}
            stroke="#8C87FF"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="bs-atom-trail"
          />
          <circle cx={cx - 98} cy={cy} r="3.4" fill="#F7F8F8" stroke="#8C87FF" strokeWidth="1.2" />
        </g>
      </g>

      {/* Orbit 3 (90deg) with electron & trail */}
      <g transform={`rotate(90 ${cx} ${cy})`}>
        <path
          d={`M ${cx - 98} ${cy} A 98 34 0 0 0 ${cx + 98} ${cy}`}
          stroke="#D6DAE4"
          strokeWidth="1.2"
        />
        <g className="bs-atom-orbit bs-atom-orbit-3">
          <path
            d={`M ${cx + 76} ${cy - 21} A 98 34 0 0 1 ${cx + 98} ${cy}`}
            stroke="#8C87FF"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="bs-atom-trail"
          />
          <circle cx={cx + 98} cy={cy} r="3.4" fill="#8C87FF" />
        </g>
      </g>

      {/* Glowing violet nucleus */}
      <circle cx={cx} cy={cy} r="14" fill="#1B1A30" stroke="#8C87FF" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="6.5" fill="#8C87FF" />
      <circle cx={cx} cy={cy} r="2.5" fill="#F7F8F8" />
    </svg>
  );
}
