import type { CSSProperties } from "react";

// Isometric helpers (30deg axonometric, matching betascale-hero.svg)
function isoPoint(
  u: number,
  v: number,
  z: number,
  cx = 200,
  cy = 165
): [number, number] {
  const x = cx + (u - v) * 0.8660254;
  const y = cy + (u + v) * 0.5 - z;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function pts(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

interface TileProps {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  z0: number;
  z1: number;
  cx: number;
  cy: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke: string;
  topStroke: string;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}

function IsoTile({
  u0,
  v0,
  u1,
  v1,
  z0,
  z1,
  cx,
  cy,
  topFill,
  leftFill,
  rightFill,
  stroke,
  topStroke,
  strokeWidth = 1.1,
  className,
  style,
}: TileProps) {
  const tN = isoPoint(u0, v0, z1, cx, cy);
  const tE = isoPoint(u1, v0, z1, cx, cy);
  const tS = isoPoint(u1, v1, z1, cx, cy);
  const tW = isoPoint(u0, v1, z1, cx, cy);

  const bE = isoPoint(u1, v0, z0, cx, cy);
  const bS = isoPoint(u1, v1, z0, cx, cy);
  const bW = isoPoint(u0, v1, z0, cx, cy);

  return (
    <g
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      className={className}
      style={style}
    >
      <polygon points={pts([tW, tS, bS, bW])} fill={leftFill} stroke={stroke} />
      <polygon points={pts([tS, tE, bE, bS])} fill={rightFill} stroke={stroke} />
      <polygon points={pts([tN, tE, tS, tW])} fill={topFill} stroke={topStroke} />
    </g>
  );
}

export const FIGURE_CYCLE_SECONDS = 3.5;

const FIGURE_CYCLE_STYLE = {
  ["--bs-fig-cycle" as string]: `${FIGURE_CYCLE_SECONDS}s`,
} as CSSProperties;

export interface DomainFigureProps {
  active?: boolean;
}

/** FIG 3.1 — Core AI/ML: 6x6 isometric attention matrix with token blocks feeding in */
export function CoreAiMlFigure({ active = true }: DomainFigureProps) {
  const cx = 206;
  const cy = 152;

  const heights = [
    [22, 10, 8, 14, 7, 11],
    [9, 24, 12, 8, 32, 9],
    [7, 13, 21, 15, 10, 8],
    [12, 7, 14, 25, 11, 13],
    [8, 11, 9, 12, 23, 15],
    [10, 8, 13, 9, 14, 24],
  ];

  const tileSize = 18;
  const gap = 4;
  const step = tileSize + gap;
  const originU = -58;
  const originV = -68;

  const tokenU0 = originU - 34;
  const tokenU1 = originU - 20;

  return (
    <svg
      viewBox="16 24 368 272"
      fill="none"
      role="img"
      aria-labelledby="bs-fig-31-title bs-fig-31-desc"
      style={FIGURE_CYCLE_STYLE}
      className={`w-full h-auto max-w-[520px] mx-auto block select-none ${
        active ? "bs-domain-active" : ""
      }`}
    >
      <title id="bs-fig-31-title">Core AI/ML isometric attention matrix</title>
      <desc id="bs-fig-31-desc">
        An isometric 6 by 6 grid of attention tiles of varying heights fed by
        six input token blocks, with diagonal tiles and a primary attention cell
        highlighted in violet.
      </desc>

      <IsoTile
        u0={originU - 8}
        v0={originV - 8}
        u1={originU + 6 * step + 4}
        v1={originV + 6 * step + 4}
        z0={-8}
        z1={0}
        cx={cx}
        cy={cy}
        topFill="#0D0E13"
        leftFill="#090A0E"
        rightFill="#07080B"
        stroke="#2E323D"
        topStroke="#424754"
        strokeWidth={1.1}
      />

      {Array.from({ length: 6 }).map((_, r) => {
        const vMid = originV + r * step + tileSize * 0.5;
        const a = isoPoint(tokenU1, vMid, 2, cx, cy);
        const b = isoPoint(originU - 4, vMid, 2, cx, cy);
        const isFocusRow = r === 1;
        return (
          <line
            key={`feed-${r}`}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            stroke={isFocusRow ? "#8C87FF" : "#4A4F5C"}
            strokeWidth={isFocusRow ? 1.4 : 1.1}
            strokeDasharray="3 3"
          />
        );
      })}

      {Array.from({ length: 6 }).map((_, r) => {
        const v0 = originV + r * step + 2;
        const v1 = v0 + tileSize - 4;
        const isFocusToken = r === 1;
        return (
          <IsoTile
            key={`tok-${r}`}
            u0={tokenU0}
            v0={v0}
            u1={tokenU1}
            v1={v1}
            z0={0}
            z1={isFocusToken ? 12 : 9}
            cx={cx}
            cy={cy}
            topFill={isFocusToken ? "#1C1A34" : "#151720"}
            leftFill="#0E1016"
            rightFill="#0A0B0F"
            stroke={isFocusToken ? "#8C87FF" : "#6D7280"}
            topStroke={isFocusToken ? "#B4B1FF" : "#A4AAB8"}
            strokeWidth={1.1}
          />
        );
      })}

      {Array.from({ length: 6 }).map((_, r) =>
        Array.from({ length: 6 }).map((__, c) => {
          const u0 = originU + c * step;
          const v0 = originV + r * step;
          const u1 = u0 + tileSize;
          const v1 = v0 + tileSize;
          const h = heights[r][c];
          const isDiag = r === c;
          const isPeak = r === 1 && c === 4;
          const band = Math.min(5, Math.floor((r + c) / 2));

          return (
            <IsoTile
              key={`cell-${r}-${c}`}
              u0={u0}
              v0={v0}
              u1={u1}
              v1={v1}
              z0={0}
              z1={h}
              cx={cx}
              cy={cy}
              topFill={isPeak ? "#2A2558" : isDiag ? "#1D1B38" : "#14161E"}
              leftFill={isPeak ? "#1D1A3D" : isDiag ? "#141229" : "#0D0E14"}
              rightFill={isPeak ? "#14122B" : isDiag ? "#0F0D1E" : "#090A0E"}
              stroke={isPeak ? "#B4B1FF" : isDiag ? "#8C87FF" : "#5E6370"}
              topStroke={isPeak ? "#D6D4FF" : isDiag ? "#A7A3FF" : "#9BA1B0"}
              strokeWidth={isPeak || isDiag ? 1.25 : 1.05}
              className={`bs-attn-cell bs-attn-band-${band} ${
                isPeak ? "bs-attn-peak-idle" : ""
              }`}
            />
          );
        })
      )}

      <g className="bs-attn-sweep-u" pointerEvents="none">
        <line
          x1={isoPoint(originU - 6, originV - 6, 36, cx, cy)[0]}
          y1={isoPoint(originU - 6, originV - 6, 36, cx, cy)[1]}
          x2={isoPoint(originU - 6, originV + 6 * step, 36, cx, cy)[0]}
          y2={isoPoint(originU - 6, originV + 6 * step, 36, cx, cy)[1]}
          stroke="#8C87FF"
          strokeWidth="1.6"
          strokeOpacity="0.85"
        />
      </g>
      <g className="bs-attn-sweep-v" pointerEvents="none">
        <line
          x1={isoPoint(originU - 6, originV - 6, 36, cx, cy)[0]}
          y1={isoPoint(originU - 6, originV - 6, 36, cx, cy)[1]}
          x2={isoPoint(originU + 6 * step, originV - 6, 36, cx, cy)[0]}
          y2={isoPoint(originU + 6 * step, originV - 6, 36, cx, cy)[1]}
          stroke="#B4B1FF"
          strokeWidth="1.35"
          strokeOpacity="0.65"
        />
      </g>
    </svg>
  );
}

/** FIG 3.2 — Cloud infrastructure: 5x5 pod platform + floating control node & traces */
export function CloudInfrastructureFigure({
  active = true,
}: DomainFigureProps) {
  const cx = 200;
  const cy = 174;

  const tileSize = 20;
  const gap = 7;
  const step = tileSize + gap;
  const originU = -64;
  const originV = -64;

  const spiralOrder: [number, number][] = [
    [2, 2], [2, 3], [3, 2], [2, 1], [1, 2],
    [1, 3], [3, 3], [3, 1], [1, 1], [2, 4],
    [4, 2], [2, 0], [0, 2], [1, 4], [3, 4],
    [4, 3], [4, 1], [3, 0], [1, 0], [0, 1],
    [0, 3], [4, 4], [4, 0], [0, 4], [0, 0],
  ];
  const spiralRank = new Map<string, number>();
  spiralOrder.forEach(([r, c], idx) => spiralRank.set(`${r}-${c}`, idx));

  const activePods = new Set(["2-2", "1-3", "3-1", "0-4", "4-2"]);

  const ctrlZ0 = 56;
  const ctrlZ1 = 68;
  const ctrlTargets: [number, number][] = [
    [1, 1],
    [1, 3],
    [3, 1],
    [3, 3],
  ];

  const tracePaths = ctrlTargets.map(([tr, tc]) => {
    const tu = originU + tc * step + tileSize * 0.5;
    const tv = originV + tr * step + tileSize * 0.5;
    const pStart = isoPoint(0, 0, ctrlZ0, cx, cy);
    const pMid = isoPoint(tu, tv, ctrlZ0 - 14, cx, cy);
    const pEnd = isoPoint(tu, tv, 13, cx, cy);
    return {
      key: `${tr}-${tc}`,
      d: `M ${pStart[0]} ${pStart[1]} L ${pMid[0]} ${pMid[1]} L ${pEnd[0]} ${pEnd[1]}`,
      end: pEnd,
    };
  });

  return (
    <svg
      viewBox="16 24 368 272"
      fill="none"
      role="img"
      aria-labelledby="bs-fig-32-title bs-fig-32-desc"
      style={FIGURE_CYCLE_STYLE}
      className={`w-full h-auto max-w-[520px] mx-auto block select-none ${
        active ? "bs-domain-active" : ""
      }`}
    >
      <title id="bs-fig-32-title">Cloud infrastructure pod orchestration</title>
      <desc id="bs-fig-32-desc">
        An isometric platform holding a 5 by 5 grid of pod cubes beneath a
        floating control node linked by thin traces.
      </desc>

      <IsoTile
        u0={originU - 10}
        v0={originV - 10}
        u1={originU + 5 * step + 4}
        v1={originV + 5 * step + 4}
        z0={-10}
        z1={0}
        cx={cx}
        cy={cy}
        topFill="#0E1016"
        leftFill="#090A0E"
        rightFill="#07080B"
        stroke="#424754"
        topStroke="#6D7280"
        strokeWidth={1.15}
      />

      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, c) => {
          const u0 = originU + c * step;
          const v0 = originV + r * step;
          const u1 = u0 + tileSize;
          const v1 = v0 + tileSize;
          return (
            <polygon
              key={`slot-${r}-${c}`}
              points={pts([
                isoPoint(u0, v0, 0, cx, cy),
                isoPoint(u1, v0, 0, cx, cy),
                isoPoint(u1, v1, 0, cx, cy),
                isoPoint(u0, v1, 0, cx, cy),
              ])}
              stroke="#242730"
              strokeWidth="0.9"
            />
          );
        })
      )}

      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, c) => {
          const u0 = originU + c * step;
          const v0 = originV + r * step;
          const u1 = u0 + tileSize;
          const v1 = v0 + tileSize;
          const rank = spiralRank.get(`${r}-${c}`) ?? 0;
          const isActivePod = activePods.has(`${r}-${c}`);

          const slotA = isoPoint(u0 + 4, v1, 6, cx, cy);
          const slotB = isoPoint(u1 - 4, v1, 6, cx, cy);
          const lightPt = isoPoint(u0 + 4, v1, 9, cx, cy);

          // Staggered spiral delay scaled to FIGURE_CYCLE_SECONDS
          const podRatio = (rank * 0.01).toFixed(3);

          return (
            <g
              key={`pod-${r}-${c}`}
              className="bs-cloud-pod-loop"
              style={{
                animationDelay: `calc(var(--bs-fig-cycle) * ${podRatio})`,
              }}
            >
              <IsoTile
                u0={u0}
                v0={v0}
                u1={u1}
                v1={v1}
                z0={0}
                z1={12}
                cx={cx}
                cy={cy}
                topFill={isActivePod ? "#1E1C38" : "#151720"}
                leftFill={isActivePod ? "#151329" : "#0E1016"}
                rightFill={isActivePod ? "#0F0D1E" : "#0A0B0F"}
                stroke={isActivePod ? "#8C87FF" : "#5E6370"}
                topStroke={isActivePod ? "#B4B1FF" : "#9BA1B0"}
                strokeWidth={isActivePod ? 1.2 : 1.05}
              />
              <line
                x1={slotA[0]}
                y1={slotA[1]}
                x2={slotB[0]}
                y2={slotB[1]}
                stroke={isActivePod ? "#7772E8" : "#3A3E48"}
                strokeWidth="1"
              />
              <circle
                cx={lightPt[0]}
                cy={lightPt[1]}
                r="1.4"
                fill={isActivePod ? "#B4B1FF" : "#6D7280"}
              />
            </g>
          );
        })
      )}

      {tracePaths.map((tr) => (
        <g key={`tr-${tr.key}`}>
          <path
            d={tr.d}
            pathLength={100}
            stroke="#8C87FF"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            className="bs-cloud-trace-loop"
          />
          <circle
            cx={tr.end[0]}
            cy={tr.end[1]}
            r="2.4"
            fill="#1B1A30"
            stroke="#8C87FF"
            strokeWidth="1.1"
          />
          <circle
            cx={0}
            cy={0}
            r="2.3"
            fill="#B4B1FF"
            className="bs-cloud-packet"
            style={{ offsetPath: `path("${tr.d}")` }}
          />
        </g>
      ))}

      <g className="bs-cloud-ctrl">
        <IsoTile
          u0={-22}
          v0={-22}
          u1={22}
          v1={22}
          z0={ctrlZ0}
          z1={ctrlZ1}
          cx={cx}
          cy={cy}
          topFill="#1F1D3A"
          leftFill="#151329"
          rightFill="#0F0D1E"
          stroke="#8C87FF"
          topStroke="#C4C1FF"
          strokeWidth={1.3}
        />
        <polygon
          points={pts([
            isoPoint(-11, -11, ctrlZ1, cx, cy),
            isoPoint(11, -11, ctrlZ1, cx, cy),
            isoPoint(11, 11, ctrlZ1, cx, cy),
            isoPoint(-11, 11, ctrlZ1, cx, cy),
          ])}
          stroke="#8C87FF"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

/** FIG 3.3 — Model optimisation: 4x4x4 dense block pruned & compacted into 3x3x3 block */
export function ModelOptimisationFigure({
  active = true,
}: DomainFigureProps) {
  const cxL = 126;
  const cyL = 176;
  const cxR = 296;
  const cyR = 176;

  const cubeSize = 11;
  const step = 15;
  const origin = -30;

  const keptSet = new Set<string>();
  const prunedOrder: string[] = [];
  for (let z = 0; z < 4; z++) {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const key = `${z}-${r}-${c}`;
        const hash = (z * 13 + r * 7 + c * 11) % 10;
        if (hash < 3 || (z === 2 && r === 2 && c === 2)) {
          keptSet.add(key);
        } else {
          prunedOrder.push(key);
        }
      }
    }
  }
  const prunedRank = new Map<string, number>();
  prunedOrder.forEach((k, idx) => {
    prunedRank.set(k, (idx * 17 + 5) % prunedOrder.length);
  });

  const ghostMin = origin - 3;
  const ghostMax = origin + 4 * step - 1;
  const ghostH = 4 * step;

  const rMin = -22;
  const rMax = 22;
  const rH = 3 * step;

  const arrowStart = isoPoint(origin + 4 * step + 12, 8, 22, cxL, cyL);
  const arrowEnd = isoPoint(rMin - 14, -8, 22, cxR, cyR);

  return (
    <svg
      viewBox="16 24 368 272"
      fill="none"
      role="img"
      aria-labelledby="bs-fig-33-title bs-fig-33-desc"
      style={FIGURE_CYCLE_STYLE}
      className={`w-full h-auto max-w-[520px] mx-auto block select-none ${
        active ? "bs-domain-active" : ""
      }`}
    >
      <title id="bs-fig-33-title">Model optimisation and pruning</title>
      <desc id="bs-fig-33-desc">
        A dense 4 by 4 by 4 block of cubes on the left is pruned down to key
        violet cubes that compact into a smaller 3 by 3 by 3 block on the right.
      </desc>

      <g stroke="#2E323D" strokeWidth="1" strokeDasharray="3 4">
        <polygon
          points={pts([
            isoPoint(ghostMin, ghostMin, ghostH, cxL, cyL),
            isoPoint(ghostMax, ghostMin, ghostH, cxL, cyL),
            isoPoint(ghostMax, ghostMax, ghostH, cxL, cyL),
            isoPoint(ghostMin, ghostMax, ghostH, cxL, cyL),
          ])}
        />
        <polyline
          points={pts([
            isoPoint(ghostMin, ghostMax, 0, cxL, cyL),
            isoPoint(ghostMax, ghostMax, 0, cxL, cyL),
            isoPoint(ghostMax, ghostMin, 0, cxL, cyL),
          ])}
        />
        <line
          x1={isoPoint(ghostMin, ghostMax, ghostH, cxL, cyL)[0]}
          y1={isoPoint(ghostMin, ghostMax, ghostH, cxL, cyL)[1]}
          x2={isoPoint(ghostMin, ghostMax, 0, cxL, cyL)[0]}
          y2={isoPoint(ghostMin, ghostMax, 0, cxL, cyL)[1]}
        />
        <line
          x1={isoPoint(ghostMax, ghostMax, ghostH, cxL, cyL)[0]}
          y1={isoPoint(ghostMax, ghostMax, ghostH, cxL, cyL)[1]}
          x2={isoPoint(ghostMax, ghostMax, 0, cxL, cyL)[0]}
          y2={isoPoint(ghostMax, ghostMax, 0, cxL, cyL)[1]}
        />
        <line
          x1={isoPoint(ghostMax, ghostMin, ghostH, cxL, cyL)[0]}
          y1={isoPoint(ghostMax, ghostMin, ghostH, cxL, cyL)[1]}
          x2={isoPoint(ghostMax, ghostMin, 0, cxL, cyL)[0]}
          y2={isoPoint(ghostMax, ghostMin, 0, cxL, cyL)[1]}
        />
      </g>

      <g className="bs-opt-left-loop">
        {Array.from({ length: 4 }).map((_, z) =>
          Array.from({ length: 4 }).map((__, r) =>
            Array.from({ length: 4 }).map((___, c) => {
              const key = `${z}-${r}-${c}`;
              const isKept = keptSet.has(key);
              const rank = prunedRank.get(key) ?? 0;
              const u0 = origin + c * step;
              const v0 = origin + r * step;
              const z0 = z * step;
              const pruneRatio = ((rank / prunedOrder.length) * 0.2).toFixed(3);

              return (
                <IsoTile
                  key={key}
                  u0={u0}
                  v0={v0}
                  u1={u0 + cubeSize}
                  v1={v0 + cubeSize}
                  z0={z0}
                  z1={z0 + cubeSize}
                  cx={cxL}
                  cy={cyL}
                  topFill={isKept ? "#221F42" : "#151720"}
                  leftFill={isKept ? "#181530" : "#0D0E14"}
                  rightFill={isKept ? "#110F24" : "#090A0E"}
                  stroke={isKept ? "#8C87FF" : "#5E6370"}
                  topStroke={isKept ? "#B4B1FF" : "#9BA1B0"}
                  strokeWidth={1}
                  className={isKept ? "bs-opt-kept-loop" : "bs-opt-pruned-loop"}
                  style={
                    !isKept
                      ? {
                          animationDelay: `calc(var(--bs-fig-cycle) * ${pruneRatio})`,
                        }
                      : undefined
                  }
                />
              );
            })
          )
        )}
      </g>

      <g stroke="#8C87FF" strokeWidth="1.4" strokeLinecap="round">
        <line
          x1={arrowStart[0]}
          y1={arrowStart[1]}
          x2={arrowEnd[0]}
          y2={arrowEnd[1]}
          strokeDasharray="4 4"
        />
        <polyline
          points={`${arrowEnd[0] - 6},${arrowEnd[1] - 4} ${arrowEnd[0]},${arrowEnd[1]} ${arrowEnd[0] - 6},${arrowEnd[1] + 4}`}
          strokeLinejoin="round"
        />
      </g>

      <g stroke="#4A4F5C" strokeWidth="1.1" strokeDasharray="3 3">
        <polygon
          points={pts([
            isoPoint(rMin, rMin, rH, cxR, cyR),
            isoPoint(rMax, rMin, rH, cxR, cyR),
            isoPoint(rMax, rMax, rH, cxR, cyR),
            isoPoint(rMin, rMax, rH, cxR, cyR),
          ])}
        />
        <polyline
          points={pts([
            isoPoint(rMin, rMax, 0, cxR, cyR),
            isoPoint(rMax, rMax, 0, cxR, cyR),
            isoPoint(rMax, rMin, 0, cxR, cyR),
          ])}
        />
        <line
          x1={isoPoint(rMin, rMax, rH, cxR, cyR)[0]}
          y1={isoPoint(rMin, rMax, rH, cxR, cyR)[1]}
          x2={isoPoint(rMin, rMax, 0, cxR, cyR)[0]}
          y2={isoPoint(rMin, rMax, 0, cxR, cyR)[1]}
        />
        <line
          x1={isoPoint(rMax, rMax, rH, cxR, cyR)[0]}
          y1={isoPoint(rMax, rMax, rH, cxR, cyR)[1]}
          x2={isoPoint(rMax, rMax, 0, cxR, cyR)[0]}
          y2={isoPoint(rMax, rMax, 0, cxR, cyR)[1]}
        />
        <line
          x1={isoPoint(rMax, rMin, rH, cxR, cyR)[0]}
          y1={isoPoint(rMax, rMin, rH, cxR, cyR)[1]}
          x2={isoPoint(rMax, rMin, 0, cxR, cyR)[0]}
          y2={isoPoint(rMax, rMin, 0, cxR, cyR)[1]}
        />
      </g>

      <g className="bs-opt-right-loop">
        {Array.from({ length: 3 }).map((_, z) =>
          Array.from({ length: 3 }).map((__, r) =>
            Array.from({ length: 3 }).map((___, c) => {
              if ((z + r + c) % 3 === 1 && !(z === 1 && r === 1 && c === 1)) {
                return null;
              }
              const u0 = -19 + c * 14;
              const v0 = -19 + r * 14;
              const z0 = 2 + z * 14;
              return (
                <IsoTile
                  key={`r-${z}-${r}-${c}`}
                  u0={u0}
                  v0={v0}
                  u1={u0 + 10}
                  v1={v0 + 10}
                  z0={z0}
                  z1={z0 + 10}
                  cx={cxR}
                  cy={cyR}
                  topFill="#252148"
                  leftFill="#191633"
                  rightFill="#121026"
                  stroke="#8C87FF"
                  topStroke="#C4C1FF"
                  strokeWidth={1.05}
                />
              );
            })
          )
        )}
      </g>
    </svg>
  );
}

/** FIG 3.4 — Agents for backend & web services: Central chip + API gateway, DB discs, Web window */
export function AgentsServicesFigure({ active = true }: DomainFigureProps) {
  const cx = 200;
  const cy = 162;

  const tr1Start = isoPoint(-20, -10, 22, cx, cy);
  const tr1Mid = isoPoint(-52, -10, 12, cx, cy);
  const tr1End = isoPoint(-52, -32, 12, cx, cy);
  const pathApi = `M ${tr1Start[0]} ${tr1Start[1]} L ${tr1Mid[0]} ${tr1Mid[1]} L ${tr1End[0]} ${tr1End[1]}`;

  const tr2Start = isoPoint(-10, 20, 22, cx, cy);
  const tr2Mid = isoPoint(-10, 52, 12, cx, cy);
  const tr2End = isoPoint(-40, 52, 12, cx, cy);
  const pathDb = `M ${tr2Start[0]} ${tr2Start[1]} L ${tr2Mid[0]} ${tr2Mid[1]} L ${tr2End[0]} ${tr2End[1]}`;

  const tr3Start = isoPoint(20, 0, 22, cx, cy);
  const tr3Mid = isoPoint(44, 0, 12, cx, cy);
  const tr3End = isoPoint(56, 0, 12, cx, cy);
  const pathWeb = `M ${tr3Start[0]} ${tr3Start[1]} L ${tr3Mid[0]} ${tr3Mid[1]} L ${tr3End[0]} ${tr3End[1]}`;

  const dbCenter = isoPoint(-60, 54, 0, cx, cy);

  return (
    <svg
      viewBox="16 24 368 272"
      fill="none"
      role="img"
      aria-labelledby="bs-fig-34-title bs-fig-34-desc"
      style={FIGURE_CYCLE_STYLE}
      className={`w-full h-auto max-w-[520px] mx-auto block select-none ${
        active ? "bs-domain-active" : ""
      }`}
    >
      <title id="bs-fig-34-title">Agents operating backend and web services</title>
      <desc id="bs-fig-34-desc">
        A central floating agent chip connected by three traces to an API
        gateway block, a stacked three-disc database, and a web window.
      </desc>

      <g stroke="#4A4F5C" strokeWidth="1.2" strokeLinejoin="round">
        <path d={pathApi} />
        <path d={pathDb} />
        <path d={pathWeb} />
      </g>

      <g className="bs-agent-target-loop bs-agent-target-api-loop">
        <IsoTile
          u0={-78}
          v0={-66}
          u1={-38}
          v1={-32}
          z0={0}
          z1={24}
          cx={cx}
          cy={cy}
          topFill="#151720"
          leftFill="#0E1016"
          rightFill="#0A0B0F"
          stroke="#767B89"
          topStroke="#B8BDC9"
          strokeWidth={1.15}
        />
        {[8, 15].map((z, i) => {
          const a = isoPoint(-72, -32, z, cx, cy);
          const b = isoPoint(-44, -32, z, cx, cy);
          return (
            <line
              key={i}
              x1={a[0]}
              y1={a[1]}
              x2={b[0]}
              y2={b[1]}
              stroke="#5D6270"
              strokeWidth="1.1"
            />
          );
        })}
        {[-66, -58, -50].map((u, i) => {
          const p = isoPoint(u, -32, 19, cx, cy);
          return <circle key={i} cx={p[0]} cy={p[1]} r="1.4" fill="#8E94A3" />;
        })}
      </g>

      <g className="bs-agent-target-loop bs-agent-target-db-loop">
        {[0, 11, 22].map((dz, idx) => (
          <g key={idx}>
            <ellipse
              cx={dbCenter[0]}
              cy={dbCenter[1] - dz}
              rx="24"
              ry="12"
              fill="#0E1016"
              stroke="#767B89"
              strokeWidth="1.15"
            />
            <path
              d={`M ${dbCenter[0] - 24} ${dbCenter[1] - dz - 7} V ${dbCenter[1] - dz} A 24 12 0 0 0 ${dbCenter[0] + 24} ${dbCenter[1] - dz} V ${dbCenter[1] - dz - 7}`}
              fill="#0B0C11"
              stroke="#767B89"
              strokeWidth="1.15"
            />
            <ellipse
              cx={dbCenter[0]}
              cy={dbCenter[1] - dz - 7}
              rx="24"
              ry="12"
              fill="#151720"
              stroke="#B8BDC9"
              strokeWidth="1.15"
            />
          </g>
        ))}
      </g>

      <g className="bs-agent-target-loop bs-agent-target-web-loop">
        <IsoTile
          u0={56}
          v0={-34}
          u1={104}
          v1={28}
          z0={0}
          z1={7}
          cx={cx}
          cy={cy}
          topFill="#151720"
          leftFill="#0E1016"
          rightFill="#0A0B0F"
          stroke="#767B89"
          topStroke="#B8BDC9"
          strokeWidth={1.15}
        />
        <line
          x1={isoPoint(56, -22, 7, cx, cy)[0]}
          y1={isoPoint(56, -22, 7, cx, cy)[1]}
          x2={isoPoint(104, -22, 7, cx, cy)[0]}
          y2={isoPoint(104, -22, 7, cx, cy)[1]}
          stroke="#424754"
          strokeWidth="1"
        />
        {[-10, 2, 14].map((v, i) => (
          <line
            key={i}
            x1={isoPoint(64, v, 7, cx, cy)[0]}
            y1={isoPoint(64, v, 7, cx, cy)[1]}
            x2={isoPoint(i === 2 ? 86 : 94, v, 7, cx, cy)[0]}
            y2={isoPoint(i === 2 ? 86 : 94, v, 7, cx, cy)[1]}
            stroke="#5D6270"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        ))}
      </g>

      <circle
        cx={0}
        cy={0}
        r="3"
        fill="#B4B1FF"
        className="bs-agent-packet-loop bs-agent-packet-api-loop"
        style={{ offsetPath: `path("${pathApi}")` }}
      />
      <circle
        cx={0}
        cy={0}
        r="3"
        fill="#B4B1FF"
        className="bs-agent-packet-loop bs-agent-packet-db-loop"
        style={{ offsetPath: `path("${pathDb}")` }}
      />
      <circle
        cx={0}
        cy={0}
        r="3"
        fill="#B4B1FF"
        className="bs-agent-packet-loop bs-agent-packet-web-loop"
        style={{ offsetPath: `path("${pathWeb}")` }}
      />

      <g className="bs-agent-chip">
        <IsoTile
          u0={-22}
          v0={-22}
          u1={22}
          v1={22}
          z0={22}
          z1={34}
          cx={cx}
          cy={cy}
          topFill="#1F1D3A"
          leftFill="#151329"
          rightFill="#0F0D1E"
          stroke="#B4B1FF"
          topStroke="#D6D4FF"
          strokeWidth={1.3}
        />
        <polygon
          points={pts([
            isoPoint(-12, -12, 34, cx, cy),
            isoPoint(12, -12, 34, cx, cy),
            isoPoint(12, 12, 34, cx, cy),
            isoPoint(-12, 12, 34, cx, cy),
          ])}
          stroke="#8C87FF"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
