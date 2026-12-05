// Isometric projection helpers (30deg axonometric, matching betascale-hero.svg)
function isoPoint(
  u: number,
  v: number,
  z: number,
  cx = 120,
  cy = 104
): [number, number] {
  const x = cx + (u - v) * 0.8660254;
  const y = cy + (u + v) * 0.5 - z;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function pts(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

interface SolidBlockProps {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  z0: number;
  z1: number;
  cx?: number;
  cy?: number;
  topFill?: string;
  leftFill?: string;
  rightFill?: string;
  stroke?: string;
  topStroke?: string;
  strokeWidth?: number;
}

function SolidIsoBlock({
  u0,
  v0,
  u1,
  v1,
  z0,
  z1,
  cx = 120,
  cy = 104,
  topFill = "#14161D",
  leftFill = "#0D0E13",
  rightFill = "#090A0E",
  stroke = "#8E94A3",
  topStroke = "#D6DAE4",
  strokeWidth = 1.2,
}: SolidBlockProps) {
  const tN = isoPoint(u0, v0, z1, cx, cy);
  const tE = isoPoint(u1, v0, z1, cx, cy);
  const tS = isoPoint(u1, v1, z1, cx, cy);
  const tW = isoPoint(u0, v1, z1, cx, cy);

  const bE = isoPoint(u1, v0, z0, cx, cy);
  const bS = isoPoint(u1, v1, z0, cx, cy);
  const bW = isoPoint(u0, v1, z0, cx, cy);

  return (
    <g strokeLinejoin="round" strokeWidth={strokeWidth}>
      <polygon
        points={pts([tW, tS, bS, bW])}
        fill={leftFill}
        stroke={stroke}
      />
      <polygon
        points={pts([tS, tE, bE, bS])}
        fill={rightFill}
        stroke={stroke}
      />
      <polygon
        points={pts([tN, tE, tS, tW])}
        fill={topFill}
        stroke={topStroke}
      />
    </g>
  );
}

/** Stage 01 — Research: Stack of paper documents with text lines + magnifying glass */
export function StageResearchFigure() {
  const cx = 120;
  const cy = 112;

  // Text lines on top sheet (z = 16)
  const textLines = [
    { a: isoPoint(-28, -28, 16, cx, cy), b: isoPoint(18, -28, 16, cx, cy), underGlass: false },
    { a: isoPoint(-28, -12, 16, cx, cy), b: isoPoint(26, -12, 16, cx, cy), underGlass: true },
    { a: isoPoint(-28, 4, 16, cx, cy), b: isoPoint(22, 4, 16, cx, cy), underGlass: true },
    { a: isoPoint(-28, 20, 16, cx, cy), b: isoPoint(10, 20, 16, cx, cy), underGlass: false },
    { a: isoPoint(-28, 36, 16, cx, cy), b: isoPoint(24, 36, 16, cx, cy), underGlass: false },
  ];

  // Magnifying glass centered above top sheet
  const lensCenter = isoPoint(-4, -2, 36, cx, cy);
  const handleStart = isoPoint(14, 16, 36, cx, cy);
  const handleEnd = isoPoint(40, 42, 34, cx, cy);

  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[220px] block select-none"
    >
      {/* Bottom & middle paper sheets (slightly offset) */}
      <SolidIsoBlock
        u0={-42}
        v0={-48}
        u1={38}
        v1={52}
        z0={0}
        z1={4}
        cx={cx}
        cy={cy}
        stroke="#5D6270"
        topStroke="#6B7080"
      />
      <SolidIsoBlock
        u0={-40}
        v0={-46}
        u1={40}
        v1={54}
        z0={6}
        z1={10}
        cx={cx}
        cy={cy}
        stroke="#767B89"
        topStroke="#8E94A3"
      />
      {/* Top paper sheet */}
      <SolidIsoBlock
        u0={-42}
        v0={-50}
        u1={38}
        v1={50}
        z0={12}
        z1={16}
        cx={cx}
        cy={cy}
        topFill="#161820"
        stroke="#A4AAB8"
        topStroke="#E4E6EE"
      />

      {/* Document text lines */}
      {textLines.map((line, idx) => (
        <line
          key={idx}
          x1={line.a[0]}
          y1={line.a[1]}
          x2={line.b[0]}
          y2={line.b[1]}
          stroke={line.underGlass ? "#8E94A3" : "#5D6270"}
          strokeWidth="1.4"
          strokeLinecap="round"
          className={line.underGlass ? "bs-res-line" : undefined}
        />
      ))}

      {/* Magnifying glass (glides on hover) */}
      <g className="bs-res-glass">
        <line
          x1={handleStart[0]}
          y1={handleStart[1]}
          x2={handleEnd[0]}
          y2={handleEnd[1]}
          stroke="#D6DAE4"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <ellipse
          cx={lensCenter[0]}
          cy={lensCenter[1]}
          rx="20"
          ry="13"
          fill="#1B1A30"
          fillOpacity="0.45"
          stroke="#8C87FF"
          strokeWidth="1.5"
        />
        <ellipse
          cx={lensCenter[0]}
          cy={lensCenter[1]}
          rx="14"
          ry="8.5"
          stroke="#D6DAE4"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

/** Stage 02 — Prototype: Breadboard with components, jumper wires, and one LED */
export function StagePrototypeFigure() {
  const cx = 120;
  const cy = 114;

  // Breadboard pin-grid dots on top surface (z = 10)
  const holes: [number, number][] = [];
  for (let u = -42; u <= 42; u += 14) {
    for (let v = -24; v <= 24; v += 16) {
      holes.push(isoPoint(u, v, 10, cx, cy));
    }
  }

  // Jumper wire 1 (seated)
  const w1a = isoPoint(-36, -16, 10, cx, cy);
  const w1b = isoPoint(-14, 16, 10, cx, cy);
  const w1Ctrl = isoPoint(-25, 0, 32, cx, cy);

  // Jumper wire 2 (last wire — hovers slightly above socket, plugs in on hover)
  const w2a = isoPoint(-8, -18, 10, cx, cy);
  const w2b = isoPoint(14, 12, 10, cx, cy);
  const w2Ctrl = isoPoint(3, -3, 34, cx, cy);

  // LED position on right side of breadboard
  const ledBase = isoPoint(34, 8, 10, cx, cy);
  const ledTop = isoPoint(34, 8, 22, cx, cy);

  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[220px] block select-none"
    >
      {/* Breadboard base */}
      <SolidIsoBlock
        u0={-58}
        v0={-36}
        u1={58}
        v1={36}
        z0={0}
        z1={10}
        cx={cx}
        cy={cy}
        topFill="#14161D"
        stroke="#9BA1B0"
        topStroke="#D6DAE4"
      />

      {/* Power rail lines */}
      <line
        x1={isoPoint(-50, -29, 10, cx, cy)[0]}
        y1={isoPoint(-50, -29, 10, cx, cy)[1]}
        x2={isoPoint(50, -29, 10, cx, cy)[0]}
        y2={isoPoint(50, -29, 10, cx, cy)[1]}
        stroke="#4A4E59"
        strokeWidth="1"
      />
      <line
        x1={isoPoint(-50, 29, 10, cx, cy)[0]}
        y1={isoPoint(-50, 29, 10, cx, cy)[1]}
        x2={isoPoint(50, 29, 10, cx, cy)[0]}
        y2={isoPoint(50, 29, 10, cx, cy)[1]}
        stroke="#4A4E59"
        strokeWidth="1"
      />

      {/* Pin socket dots */}
      {holes.map(([x, y], idx) => (
        <circle key={idx} cx={x} cy={y} r="1.1" fill="#4A4E59" />
      ))}

      {/* IC chip component */}
      <SolidIsoBlock
        u0={-22}
        v0={-10}
        u1={4}
        v1={10}
        z0={10}
        z1={18}
        cx={cx}
        cy={cy}
        topFill="#1A1C24"
        stroke="#8E94A3"
        topStroke="#D6DAE4"
        strokeWidth={1.1}
      />

      {/* Seated jumper wire */}
      <path
        d={`M ${w1a[0]} ${w1a[1]} Q ${w1Ctrl[0]} ${w1Ctrl[1]} ${w1b[0]} ${w1b[1]}`}
        stroke="#A4AAB8"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Last jumper wire (plugs in on hover) */}
      <g className="bs-proto-wire">
        <path
          d={`M ${w2a[0]} ${w2a[1]} Q ${w2Ctrl[0]} ${w2Ctrl[1]} ${w2b[0]} ${w2b[1]}`}
          stroke="#8C87FF"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={w2b[0]} cy={w2b[1]} r="2" fill="#8C87FF" />
      </g>

      {/* LED leads + dome */}
      <line
        x1={ledBase[0] - 2}
        y1={ledBase[1]}
        x2={ledBase[0] - 2}
        y2={ledTop[1] + 4}
        stroke="#8E94A3"
        strokeWidth="1.1"
      />
      <line
        x1={ledBase[0] + 2}
        y1={ledBase[1]}
        x2={ledBase[0] + 2}
        y2={ledTop[1] + 4}
        stroke="#8E94A3"
        strokeWidth="1.1"
      />
      <circle
        cx={ledTop[0]}
        cy={ledTop[1]}
        r="11"
        fill="#8C87FF"
        className="bs-proto-led-glow"
      />
      <path
        d={`M ${ledTop[0] - 6} ${ledTop[1] + 4} A 6 7 0 1 1 ${ledTop[0] + 6} ${ledTop[1] + 4} Z`}
        stroke="#D6DAE4"
        strokeWidth="1.2"
        className="bs-proto-led"
      />
    </svg>
  );
}

/** Stage 03 — Engineer: Server rack with slim units, status lights, and cables */
export function StageEngineerFigure() {
  const cx = 120;
  const cy = 122;

  const rackUnits = [
    { z0: 6, z1: 18, slide: false },
    { z0: 21, z1: 33, slide: false },
    { z0: 36, z1: 48, slide: true },
    { z0: 51, z1: 63, slide: false },
  ];

  // Side cable bundle
  const cable1a = isoPoint(34, -22, 58, cx, cy);
  const cable1b = isoPoint(44, -8, 12, cx, cy);
  const cable2a = isoPoint(34, -14, 42, cx, cy);
  const cable2b = isoPoint(42, 4, 8, cx, cy);

  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[220px] block select-none"
    >
      {/* Side routing cables */}
      <path
        d={`M ${cable1a[0]} ${cable1a[1]} C ${cable1a[0] + 16} ${cable1a[1] + 6}, ${cable1b[0] + 10} ${cable1b[1] - 12}, ${cable1b[0]} ${cable1b[1]}`}
        stroke="#5D6270"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d={`M ${cable2a[0]} ${cable2a[1]} C ${cable2a[0] + 14} ${cable2a[1] + 8}, ${cable2b[0] + 8} ${cable2b[1] - 10}, ${cable2b[0]} ${cable2b[1]}`}
        stroke="#8C87FF"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Outer server rack cabinet */}
      <SolidIsoBlock
        u0={-34}
        v0={-34}
        u1={34}
        v1={34}
        z0={0}
        z1={72}
        cx={cx}
        cy={cy}
        topFill="#121319"
        leftFill="#0B0C10"
        rightFill="#08090C"
        stroke="#767B89"
        topStroke="#B8BDC9"
      />

      {/* Slim rack units */}
      {rackUnits.map((unit, idx) => {
        const led1 = isoPoint(-20, 34, (unit.z0 + unit.z1) / 2, cx, cy);
        const led2 = isoPoint(-10, 34, (unit.z0 + unit.z1) / 2, cx, cy);
        const slotA = isoPoint(2, 34, (unit.z0 + unit.z1) / 2, cx, cy);
        const slotB = isoPoint(24, 34, (unit.z0 + unit.z1) / 2, cx, cy);

        return (
          <g
            key={unit.z0}
            className={unit.slide ? "bs-eng-unit" : undefined}
          >
            <SolidIsoBlock
              u0={-30}
              v0={-30}
              u1={30}
              v1={34}
              z0={unit.z0}
              z1={unit.z1}
              cx={cx}
              cy={cy}
              topFill="#161821"
              leftFill="#101218"
              rightFill="#0A0B0F"
              stroke={unit.slide ? "#D6DAE4" : "#8E94A3"}
              topStroke={unit.slide ? "#E4E6EE" : "#A4AAB8"}
              strokeWidth={1.1}
            />
            {/* Front vent line */}
            <line
              x1={slotA[0]}
              y1={slotA[1]}
              x2={slotB[0]}
              y2={slotB[1]}
              stroke="#4A4E59"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Status lights */}
            <circle
              cx={led1[0]}
              cy={led1[1]}
              r="1.8"
              fill="#8C87FF"
              className={`bs-eng-led bs-eng-led-${idx}`}
            />
            <circle
              cx={led2[0]}
              cy={led2[1]}
              r="1.5"
              fill="#5D6270"
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Stage 04 — Scale: Row of rising bars left-to-right with trend line & arrow above */
export function StageScaleFigure() {
  const cx = 120;
  const cy = 132;

  const bars = [
    { u0: -52, u1: -38, h: 18, idx: 0 },
    { u0: -31, u1: -17, h: 30, idx: 1 },
    { u0: -10, u1: 4, h: 44, idx: 2 },
    { u0: 11, u1: 25, h: 60, idx: 3 },
    { u0: 32, u1: 46, h: 78, idx: 4 },
  ];

  // Trend arrow rising above the bars
  const aStart = isoPoint(-46, 0, 34, cx, cy);
  const aEnd = isoPoint(42, 0, 96, cx, cy);
  const aHead1 = [aEnd[0] - 9, aEnd[1] + 1];
  const aHead2 = [aEnd[0] - 2, aEnd[1] + 9];

  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
      className="w-full h-full max-w-[220px] block select-none"
    >
      {/* Subtle baseline */}
      <line
        x1={isoPoint(-60, 14, 0, cx, cy)[0]}
        y1={isoPoint(-60, 14, 0, cx, cy)[1]}
        x2={isoPoint(56, 14, 0, cx, cy)[0]}
        y2={isoPoint(56, 14, 0, cx, cy)[1]}
        stroke="#2C3036"
        strokeWidth="1"
      />

      {/* Rising isometric bars */}
      {bars.map((bar) => (
        <g
          key={bar.idx}
          className={`bs-scale-bar bs-scale-bar-${bar.idx}`}
        >
          <SolidIsoBlock
            u0={bar.u0}
            v0={-10}
            u1={bar.u1}
            v1={10}
            z0={0}
            z1={bar.h}
            cx={cx}
            cy={cy}
            topFill={bar.idx === 4 ? "#1B1A30" : "#15171F"}
            stroke={bar.idx >= 3 ? "#C7CCD8" : "#8E94A3"}
            topStroke={bar.idx === 4 ? "#B4B1FF" : "#E4E6EE"}
          />
        </g>
      ))}

      {/* Trend line & upward arrow */}
      <g className="bs-scale-arrow">
        <line
          x1={aStart[0]}
          y1={aStart[1]}
          x2={aEnd[0]}
          y2={aEnd[1]}
          stroke="#8C87FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="bs-scale-line"
        />
        <polyline
          points={`${aHead1[0]},${aHead1[1]} ${aEnd[0]},${aEnd[1]} ${aHead2[0]},${aHead2[1]}`}
          stroke="#8C87FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="bs-scale-head"
        />
      </g>
    </svg>
  );
}
