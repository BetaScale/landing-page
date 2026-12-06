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

/** FIG 0.2 — Engineering: Three equal-height isometric server racks in a symmetric row */
export function EngineeringFigure() {
  const cx = 140;
  const cy = 180;
  const h = 136;
  const hu = 18;
  const hv = 18;

  const drawRack = (
    cu: number,
    cv: number,
    isCenter: boolean,
    violetUnits: number[]
  ) => {
    const u0 = cu - hu;
    const u1 = cu + hu;
    const v0 = cv - hv;
    const v1 = cv + hv;

    const tN = isoPoint(u0, v0, h, cx, cy);
    const tE = isoPoint(u1, v0, h, cx, cy);
    const tS = isoPoint(u1, v1, h, cx, cy);
    const tW = isoPoint(u0, v1, h, cx, cy);

    const bE = isoPoint(u1, v0, 0, cx, cy);
    const bS = isoPoint(u1, v1, 0, cx, cy);
    const bW = isoPoint(u0, v1, 0, cx, cy);

    const topFill = isCenter ? "#181A24" : "#111218";
    const frontFill = isCenter ? "#12141C" : "#0C0D12";
    const sideFill = isCenter ? "#0B0C11" : "#08090C";
    const stroke = isCenter ? "#D6DAE4" : "#6D7280";
    const topStroke = isCenter ? "#E4E6EE" : "#838896";
    const dividerStroke = isCenter ? "#383C48" : "#252832";

    const unitCount = 8;
    const unitStep = (h - 12) / unitCount;

    return (
      <g>
        <g strokeLinejoin="round" strokeWidth={isCenter ? 1.25 : 1.15}>
          {/* Front-left face (W -> S) */}
          <polygon points={pts([tW, tS, bS, bW])} fill={frontFill} stroke={stroke} />
          {/* Right side face (S -> E) */}
          <polygon points={pts([tS, tE, bE, bS])} fill={sideFill} stroke={stroke} />
          {/* Top face */}
          <polygon points={pts([tN, tE, tS, tW])} fill={topFill} stroke={topStroke} />
        </g>

        {/* 8 server units on front-left face */}
        {Array.from({ length: unitCount }).map((_, idx) => {
          const zBot = 7 + idx * unitStep;
          const zMid = zBot + unitStep * 0.5;
          const lStart = isoPoint(u0, v1, zBot, cx, cy);
          const lEnd = isoPoint(u1, v1, zBot, cx, cy);

          const isSlideUnit = isCenter && idx === 4;
          const isViolet = violetUnits.includes(idx);

          const lightPos = isoPoint(u0 + (u1 - u0) * 0.22, v1, zMid, cx, cy);
          const ventA = isoPoint(u0 + (u1 - u0) * 0.44, v1, zMid, cx, cy);
          const ventB = isoPoint(u0 + (u1 - u0) * 0.84, v1, zMid, cx, cy);

          const unitContent = (
            <g key={idx}>
              {isSlideUnit && (
                <polygon
                  points={pts([
                    isoPoint(u0, v1, zBot + unitStep - 1, cx, cy),
                    isoPoint(u1, v1, zBot + unitStep - 1, cx, cy),
                    lEnd,
                    lStart,
                  ])}
                  fill="#1A1D29"
                  stroke="#E4E6EE"
                  strokeWidth="1.1"
                />
              )}
              <line
                x1={lStart[0]}
                y1={lStart[1]}
                x2={lEnd[0]}
                y2={lEnd[1]}
                stroke={dividerStroke}
                strokeWidth="1.2"
              />
              {/* Single larger status light */}
              <circle
                cx={lightPos[0]}
                cy={lightPos[1]}
                r={isCenter ? 2.2 : 1.9}
                fill={isViolet ? "#8C87FF" : "#525764"}
                className={
                  isViolet
                    ? `bs-dc-light bs-dc-light-${idx}`
                    : `bs-dc-light-dim bs-dc-light-${idx}`
                }
              />
              {/* Single slim vent slit */}
              <line
                x1={ventA[0]}
                y1={ventA[1]}
                x2={ventB[0]}
                y2={ventB[1]}
                stroke={isCenter ? "#4A4F5C" : "#2E323D"}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          );

          return isSlideUnit ? (
            <g key={idx} className="bs-dc-slide-unit">
              {unitContent}
            </g>
          ) : (
            unitContent
          );
        })}
      </g>
    );
  };

  // Floor grid extending past the racks on z = 0
  const floorLines: [number, number, number, number][] = [];
  for (let u = -110; u <= 110; u += 22) {
    const a = isoPoint(u, -70, 0, cx, cy);
    const b = isoPoint(u, 70, 0, cx, cy);
    floorLines.push([a[0], a[1], b[0], b[1]]);
  }
  for (let v = -70; v <= 70; v += 20) {
    const a = isoPoint(-110, v, 0, cx, cy);
    const b = isoPoint(110, v, 0, cx, cy);
    floorLines.push([a[0], a[1], b[0], b[1]]);
  }

  // Thin violet cable connecting middle rack top to right rack top with round nodes
  const cableStart = isoPoint(0, 0, h, cx, cy);
  const cableEnd = isoPoint(46, -46, h, cx, cy);
  const cableMidX = (cableStart[0] + cableEnd[0]) / 2;
  const cableMidY = Math.min(cableStart[1], cableEnd[1]) - 16;

  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[320px] block select-none"
    >
      <defs>
        <radialGradient id="bs-dc-floor-grad" cx="50%" cy="74%" r="50%">
          <stop offset="30%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <mask id="bs-dc-floor-fade">
          <rect width="280" height="240" fill="url(#bs-dc-floor-grad)" />
        </mask>
      </defs>

      {/* Subtle visible floor grid fading outward */}
      <g mask="url(#bs-dc-floor-fade)" stroke="#323642" strokeWidth="1">
        {floorLines.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      {/* Symmetric row of 3 equal-height racks with clear gaps */}
      {drawRack(-46, 46, false, [5])}
      {drawRack(0, 0, true, [1, 2, 3, 4, 5, 6])}
      {drawRack(46, -46, false, [2, 6])}

      {/* Thin violet cable between middle and right racks with round connection nodes */}
      <path
        d={`M ${cableStart[0]} ${cableStart[1]} Q ${cableMidX} ${cableMidY} ${cableEnd[0]} ${cableEnd[1]}`}
        stroke="#8C87FF"
        strokeWidth="1.3"
        fill="none"
      />
      <circle
        cx={cableStart[0]}
        cy={cableStart[1]}
        r="2.6"
        fill="#1B1A30"
        stroke="#8C87FF"
        strokeWidth="1.2"
      />
      <circle
        cx={cableEnd[0]}
        cy={cableEnd[1]}
        r="2.6"
        fill="#1B1A30"
        stroke="#8C87FF"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/** FIG 0.3 — Products: One isometric app window with three floating UI pieces */
export function ProductsFigure() {
  const cx = 140;
  const cy = 152;

  const u0 = -76;
  const u1 = 76;
  const v0 = -52;
  const v1 = 52;
  const z0 = 0;
  const z1 = 10;

  // Base app window corners
  const tN = isoPoint(u0, v0, z1, cx, cy);
  const tE = isoPoint(u1, v0, z1, cx, cy);
  const tS = isoPoint(u1, v1, z1, cx, cy);
  const tW = isoPoint(u0, v1, z1, cx, cy);
  const bE = isoPoint(u1, v0, z0, cx, cy);
  const bS = isoPoint(u1, v1, z0, cx, cy);
  const bW = isoPoint(u0, v1, z0, cx, cy);

  // Title bar & sidebar dividers
  const titleBarL = isoPoint(u0, -38, z1, cx, cy);
  const titleBarR = isoPoint(u1, -38, z1, cx, cy);
  const sidebarT = isoPoint(-40, -38, z1, cx, cy);
  const sidebarB = isoPoint(-40, v1, z1, cx, cy);
  const headerL = isoPoint(-40, -22, z1, cx, cy);
  const headerR = isoPoint(u1, -22, z1, cx, cy);

  // Window dots
  const dots = [-65, -57, -49].map((u) => isoPoint(u, -45, z1, cx, cy));

  // Sidebar menu lines
  const menuLines = [-28, -16, -4, 8].map((v, i) => ({
    a: isoPoint(-68, v, z1, cx, cy),
    b: isoPoint(i === 0 ? -48 : -52, v, z1, cx, cy),
    active: i === 0,
  }));

  // Header title line
  const hdrA = isoPoint(-30, -30, z1, cx, cy);
  const hdrB = isoPoint(-2, -30, z1, cx, cy);

  // Small bar chart in main area (4 bars)
  const bars = [
    { uA: -30, uB: -23, h: 12, idx: 0 },
    { uA: -19, uB: -12, h: 18, idx: 1 },
    { uA: -8, uB: -1, h: 14, idx: 2 },
    { uA: 3, uB: 10, h: 24, idx: 3 },
  ];

  // Two content cards
  const card1 = pts([
    isoPoint(-32, 22, z1, cx, cy),
    isoPoint(14, 22, z1, cx, cy),
    isoPoint(14, 44, z1, cx, cy),
    isoPoint(-32, 44, z1, cx, cy),
  ]);
  const card2 = pts([
    isoPoint(22, 22, z1, cx, cy),
    isoPoint(66, 22, z1, cx, cy),
    isoPoint(66, 44, z1, cx, cy),
    isoPoint(22, 44, z1, cx, cy),
  ]);

  // Helper for floating 3D UI pieces (elevated +22 above z1)
  const lift = 22;
  const drawPiece = (
    pu0: number,
    pv0: number,
    pu1: number,
    pv1: number,
    pz0: number,
    pz1: number,
    fillTop: string,
    strokeColor: string
  ) => {
    const pN = isoPoint(pu0, pv0, pz1, cx, cy);
    const pE = isoPoint(pu1, pv0, pz1, cx, cy);
    const pS = isoPoint(pu1, pv1, pz1, cx, cy);
    const pW = isoPoint(pu0, pv1, pz1, cx, cy);
    const qE = isoPoint(pu1, pv0, pz0, cx, cy);
    const qS = isoPoint(pu1, pv1, pz0, cx, cy);
    const qW = isoPoint(pu0, pv1, pz0, cx, cy);
    return (
      <g strokeLinejoin="round" strokeWidth="1.15">
        <polygon points={pts([pW, pS, qS, qW])} fill="#0E0F18" stroke={strokeColor} />
        <polygon points={pts([pS, pE, qE, qS])} fill="#090A10" stroke={strokeColor} />
        <polygon points={pts([pN, pE, pS, pW])} fill={fillTop} stroke={strokeColor} />
      </g>
    );
  };

  // Drop lines (from floating z1 + lift down to window surface z1)
  const dropBtn = [isoPoint(52, -30, z1 + lift, cx, cy), isoPoint(52, -30, z1, cx, cy)];
  const dropTog = [isoPoint(24, -30, z1 + lift, cx, cy), isoPoint(24, -30, z1, cx, cy)];
  const dropChart = [isoPoint(42, 0, z1 + lift, cx, cy), isoPoint(42, 0, z1, cx, cy)];

  // Line-chart widget polyline (on z1 + lift + 4)
  const chartZ = z1 + lift + 4;
  const chartPts = pts([
    isoPoint(24, 10, chartZ, cx, cy),
    isoPoint(34, 2, chartZ, cx, cy),
    isoPoint(44, 6, chartZ, cx, cy),
    isoPoint(60, -8, chartZ, cx, cy),
  ]);

  // Toggle knob positions (off vs on along u)
  const togKnob = isoPoint(20, -30, z1 + lift + 4, cx, cy);

  // Cursor arrow near the primary button
  const curTip = isoPoint(56, -24, z1 + lift + 10, cx, cy);

  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[320px] block select-none"
    >
      {/* Base isometric app window with visible thickness */}
      <g strokeLinejoin="round" strokeWidth="1.2">
        <polygon points={pts([tW, tS, bS, bW])} fill="#0D0E13" stroke="#8E94A3" />
        <polygon points={pts([tS, tE, bE, bS])} fill="#090A0E" stroke="#8E94A3" />
        <polygon points={pts([tN, tE, tS, tW])} fill="#13151C" stroke="#D6DAE4" />
      </g>

      {/* Window chrome: title bar, sidebar, header */}
      <g stroke="#3A3E48" strokeWidth="1">
        <line x1={titleBarL[0]} y1={titleBarL[1]} x2={titleBarR[0]} y2={titleBarR[1]} />
        <line x1={sidebarT[0]} y1={sidebarT[1]} x2={sidebarB[0]} y2={sidebarB[1]} />
        <line x1={headerL[0]} y1={headerL[1]} x2={headerR[0]} y2={headerR[1]} />
      </g>

      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="#6B7080" />
      ))}

      {menuLines.map((m, i) => (
        <line
          key={i}
          x1={m.a[0]}
          y1={m.a[1]}
          x2={m.b[0]}
          y2={m.b[1]}
          stroke={m.active ? "#D6DAE4" : "#5D6270"}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ))}

      <line
        x1={hdrA[0]}
        y1={hdrA[1]}
        x2={hdrB[0]}
        y2={hdrB[1]}
        stroke="#8E94A3"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Main area: small bar chart */}
      {bars.map((bar) => {
        const bN = isoPoint(bar.uA, -8, z1 + bar.h, cx, cy);
        const bE2 = isoPoint(bar.uB, -8, z1 + bar.h, cx, cy);
        const bS2 = isoPoint(bar.uB, 10, z1 + bar.h, cx, cy);
        const bW2 = isoPoint(bar.uA, 10, z1 + bar.h, cx, cy);
        const fE = isoPoint(bar.uB, -8, z1, cx, cy);
        const fS = isoPoint(bar.uB, 10, z1, cx, cy);
        const fW = isoPoint(bar.uA, 10, z1, cx, cy);

        return (
          <g
            key={bar.idx}
            className={`bs-app-bar bs-app-bar-${bar.idx}`}
            strokeLinejoin="round"
            strokeWidth="1"
          >
            <polygon points={pts([bW2, bS2, fS, fW])} fill="#141620" stroke="#767B89" />
            <polygon points={pts([bS2, bE2, fE, fS])} fill="#0D0E14" stroke="#767B89" />
            <polygon
              points={pts([bN, bE2, bS2, bW2])}
              fill={bar.idx === 3 ? "#1E1C36" : "#1A1C26"}
              stroke={bar.idx === 3 ? "#8C87FF" : "#A4AAB8"}
            />
          </g>
        );
      })}

      {/* Main area: two content cards */}
      <polygon points={card1} fill="#0D0E13" stroke="#4A4E59" strokeWidth="1" />
      <polygon points={card2} fill="#0D0E13" stroke="#4A4E59" strokeWidth="1" />
      <line
        x1={isoPoint(-24, 30, z1, cx, cy)[0]}
        y1={isoPoint(-24, 30, z1, cx, cy)[1]}
        x2={isoPoint(4, 30, z1, cx, cy)[0]}
        y2={isoPoint(4, 30, z1, cx, cy)[1]}
        stroke="#5D6270"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1={isoPoint(30, 30, z1, cx, cy)[0]}
        y1={isoPoint(30, 30, z1, cx, cy)[1]}
        x2={isoPoint(56, 30, z1, cx, cy)[0]}
        y2={isoPoint(56, 30, z1, cx, cy)[1]}
        stroke="#5D6270"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Dashed drop lines */}
      <g
        stroke="#8C87FF"
        strokeWidth="1.1"
        strokeDasharray="2.5 3"
        className="bs-app-drop-lines"
      >
        <line x1={dropBtn[0][0]} y1={dropBtn[0][1]} x2={dropBtn[1][0]} y2={dropBtn[1][1]} />
        <line x1={dropTog[0][0]} y1={dropTog[0][1]} x2={dropTog[1][0]} y2={dropTog[1][1]} />
        <line x1={dropChart[0][0]} y1={dropChart[0][1]} x2={dropChart[1][0]} y2={dropChart[1][1]} />
      </g>

      {/* Floating Piece 1: Line-chart widget */}
      <g className="bs-app-float bs-app-float-chart">
        {drawPiece(18, -14, 66, 14, z1 + lift, z1 + lift + 4, "#151722", "#9BA1B0")}
        <polyline
          points={chartPts}
          stroke="#8C87FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Floating Piece 2: Toggle switch */}
      <g className="bs-app-float bs-app-float-toggle">
        {drawPiece(14, -34, 32, -26, z1 + lift, z1 + lift + 4, "#18172B", "#8C87FF")}
        <circle
          cx={togKnob[0]}
          cy={togKnob[1]}
          r="2.6"
          fill="#E4E6EE"
          className="bs-app-toggle-knob"
        />
      </g>

      {/* Floating Piece 3: Primary button */}
      <g className="bs-app-float bs-app-float-btn">
        {drawPiece(38, -34, 66, -26, z1 + lift, z1 + lift + 4, "#1D1B35", "#8C87FF")}
        <line
          x1={isoPoint(44, -30, z1 + lift + 4, cx, cy)[0]}
          y1={isoPoint(44, -30, z1 + lift + 4, cx, cy)[1]}
          x2={isoPoint(60, -30, z1 + lift + 4, cx, cy)[0]}
          y2={isoPoint(60, -30, z1 + lift + 4, cx, cy)[1]}
          stroke="#E4E6EE"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      {/* Small cursor arrow hovering near button */}
      <g className="bs-app-cursor">
        <polygon
          points={`${curTip[0]},${curTip[1]} ${curTip[0] + 2},${curTip[1] + 11} ${curTip[0] + 5.5},${curTip[1] + 8} ${curTip[0] + 10},${curTip[1] + 7}`}
          fill="#F7F8F8"
          stroke="#08090A"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function buildOrbitPaths(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  angleDeg: number
) {
  const rad = (angleDeg * Math.PI) / 180;
  const dx = rx * Math.cos(rad);
  const dy = rx * Math.sin(rad);
  const x0 = Number((cx - dx).toFixed(2));
  const y0 = Number((cy - dy).toFixed(2));
  const x1 = Number((cx + dx).toFixed(2));
  const y1 = Number((cy + dy).toFixed(2));

  const backPath = `M ${x0} ${y0} A ${rx} ${ry} ${angleDeg} 0 1 ${x1} ${y1}`;
  const frontPath = `M ${x1} ${y1} A ${rx} ${ry} ${angleDeg} 0 1 ${x0} ${y0}`;
  const fullPath = `${backPath} A ${rx} ${ry} ${angleDeg} 0 1 ${x0} ${y0}`;

  return { backPath, frontPath, fullPath };
}

/** FIG 0.4 — Innovation: Atom-like form with 3 tilted orbit rings around a glowing violet core */
export function InnovationFigure() {
  const cx = 140;
  const cy = 120;
  const rx = 98;
  const ry = 34;

  const orbits = [
    { id: 1, angle: -30, frontStroke: "#B8BDC9", staticOffset: "78%" },
    { id: 2, angle: 30, frontStroke: "#9BA1B0", staticOffset: "62%" },
    { id: 3, angle: 90, frontStroke: "#D6DAE4", staticOffset: "86%" },
  ].map((o) => ({
    ...o,
    ...buildOrbitPaths(cx, cy, rx, ry, o.angle),
  }));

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

      {/* Back halves of the 3 orbit rings (dimmer, behind nucleus) */}
      <g stroke="#3C404A" strokeWidth="1.1">
        {orbits.map((orbit) => (
          <path key={`back-${orbit.id}`} d={orbit.backPath} />
        ))}
      </g>

      {/* Back-half electrons & trails (pass behind nucleus with reduced size & opacity) */}
      {orbits.map((orbit) => (
        <g key={`eb-${orbit.id}`} className={`bs-atom-back bs-atom-ring-${orbit.id}`}>
          <path
            d={orbit.fullPath}
            pathLength={1000}
            stroke="#8C87FF"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="bs-atom-trail-outer"
          />
          <circle
            cx={0}
            cy={0}
            r="2.7"
            fill="#C4C1FF"
            className="bs-atom-electron"
            style={{ offsetPath: `path("${orbit.fullPath}")` }}
          />
        </g>
      ))}

      {/* Glowing violet nucleus */}
      <circle cx={cx} cy={cy} r="14" fill="#1B1A30" stroke="#8C87FF" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="6.5" fill="#8C87FF" />
      <circle cx={cx} cy={cy} r="2.5" fill="#F7F8F8" />

      {/* Front halves of the 3 orbit rings (brighter, in front of nucleus) */}
      {orbits.map((orbit) => (
        <path
          key={`front-${orbit.id}`}
          d={orbit.frontPath}
          stroke={orbit.frontStroke}
          strokeWidth="1.2"
        />
      ))}

      {/* Front-half electrons & fading violet trails (in front of nucleus) */}
      {orbits.map((orbit) => (
        <g key={`ef-${orbit.id}`} className={`bs-atom-front bs-atom-ring-${orbit.id}`}>
          <path
            d={orbit.fullPath}
            pathLength={1000}
            stroke="#8C87FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="bs-atom-trail-outer"
          />
          <path
            d={orbit.fullPath}
            pathLength={1000}
            stroke="#B4B1FF"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="bs-atom-trail-inner"
          />
          <circle
            cx={0}
            cy={0}
            r="3.5"
            fill="#F7F8F8"
            stroke="#8C87FF"
            strokeWidth="1.3"
            className="bs-atom-electron bs-atom-electron-static"
            style={{
              offsetPath: `path("${orbit.fullPath}")`,
              ["--bs-static-pos" as string]: orbit.staticOffset,
            }}
          />
        </g>
      ))}
    </svg>
  );
}
