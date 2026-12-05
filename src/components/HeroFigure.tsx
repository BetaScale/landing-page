export function HeroFigure() {
  return (
    <div className="w-full max-w-[600px] mx-auto">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 680 620"
        role="img"
        aria-labelledby="bs-hero-title bs-hero-desc"
        className="w-full h-auto block select-none"
      >
        <title id="bs-hero-title">Isometric stack for BetaScale</title>
        <desc id="bs-hero-desc">
          Three floating platforms labelled Research, Engineering and Systems,
          with a chip carrying the BetaScale logo on top.
        </desc>
        <style>{`
          .bs-label{font-family:var(--font-sans),Inter,system-ui,sans-serif;font-weight:500;font-size:14px}
          .bs-small{font-family:var(--font-sans),Inter,system-ui,sans-serif;font-weight:400;font-size:12px}
          .bs-flow{stroke:#8c87ff;stroke-width:1.6;stroke-dasharray:5 7;animation:bs-f 1s linear infinite}
          .bs-float{animation:bs-b 4s ease-in-out infinite}
          @keyframes bs-f{to{stroke-dashoffset:-24}}
          @keyframes bs-b{50%{transform:translateY(-8px)}}
          @media (prefers-reduced-motion:reduce){.bs-flow,.bs-float{animation:none}}
        `}</style>
        <defs>
          <pattern
            id="bs-iso"
            width="104"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0L104 60M104 0L0 60"
              fill="none"
              stroke="#17181e"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="bs-iso-grad" cx="50%" cy="50%" r="50%">
            <stop offset="35%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id="bs-iso-fade">
            <rect width="680" height="620" fill="url(#bs-iso-grad)" />
          </mask>
          <linearGradient
            id="bs-logoBase"
            x1="260"
            y1="300"
            x2="700"
            y2="680"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="38%" stopColor="#f3f5f8" />
            <stop offset="70%" stopColor="#d5dae3" />
            <stop offset="100%" stopColor="#9fa6b5" />
          </linearGradient>
          <radialGradient
            id="bs-logoShadow"
            cx="576"
            cy="614"
            r="190"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#434957" stopOpacity="0.58" />
            <stop offset="42%" stopColor="#535a6b" stopOpacity="0.38" />
            <stop offset="75%" stopColor="#6b7385" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#6b7385" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="bs-logoCore"
            cx="584"
            cy="624"
            r="112"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#323845" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#3f4656" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3f4656" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="bs-logoLeft"
            cx="290"
            cy="635"
            r="165"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="bs-logoRim"
            cx="705"
            cy="635"
            r="102"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#eef2f8" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#eef2f8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#eef2f8" stopOpacity="0" />
          </radialGradient>
          <path
            id="bs-mark"
            d="M322 281H517A48 48 0 0 1 565 329V378A16 16 0 0 0 581 394H662A46 46 0 0 1 708 440V473A12 12 0 0 1 696 485H581A16 16 0 0 0 565 501V559A16 16 0 0 0 581 575H651.5A56.5 56.5 0 0 1 651.5 688H575A10 10 0 0 1 565 678V591A16 16 0 0 0 549 575H449A16 16 0 0 0 433 591V676A12 12 0 0 1 421 688H275A12 12 0 0 1 263 676V587A12 12 0 0 1 275 575H417A16 16 0 0 0 433 559V495A10 10 0 0 1 443 485H549A16 16 0 0 0 565 469V410A16 16 0 0 0 549 394H322A12 12 0 0 1 310 382V293A12 12 0 0 1 322 281Z"
          />
        </defs>

        <rect
          width="680"
          height="620"
          fill="url(#bs-iso)"
          mask="url(#bs-iso-fade)"
        />

        <g stroke="#7d818d" strokeWidth="1.4" strokeLinejoin="round">
          <polygon points="340,280 565,410 340,540 115,410" fill="#101116" />
          <polygon points="115,410 340,540 340,584 115,454" fill="#0c0d11" />
          <polygon points="340,540 565,410 565,454 340,584" fill="#0a0b0e" />
          <polygon
            points="340,294 540.9,410 340,526 139.1,410"
            fill="none"
            stroke="#32343e"
          />
        </g>
        <path
          className="bs-flow"
          fill="none"
          d="M115 410V344M340 540V474M565 410V344"
        />

        <g stroke="#a9adba" strokeWidth="1.4" strokeLinejoin="round">
          <polygon points="340,170 565,300 340,430 115,300" fill="#121319" />
          <polygon points="115,300 340,430 340,474 115,344" fill="#0d0e13" />
          <polygon points="340,430 565,300 565,344 340,474" fill="#0b0c10" />
          <polygon
            points="340,184 540.9,300 340,416 139.1,300"
            fill="none"
            stroke="#3c3f4a"
          />
        </g>
        <path
          className="bs-flow"
          fill="none"
          d="M115 300V234M340 430V364M565 300V234"
        />

        <g stroke="#e4e6ee" strokeWidth="1.6" strokeLinejoin="round">
          <polygon points="340,60 565,190 340,320 115,190" fill="#15161d" />
          <polygon points="115,190 340,320 340,364 115,234" fill="#0f1015" />
          <polygon points="340,320 565,190 565,234 340,364" fill="#0c0d12" />
          <polygon
            points="340,74 540.9,190 340,306 139.1,190"
            fill="none"
            stroke="#4a4d59"
            strokeWidth="1"
          />
        </g>
        <polygon
          points="340,124 454.3,190 340,256 225.7,190"
          fill="none"
          stroke="#8c87ff"
          strokeDasharray="4 5"
        />
        <g stroke="#8c87ff" strokeWidth="1.4" fill="none">
          <path d="M414.5 213L454.3 236M379.8 233L419.6 256M265.5 213L225.7 236M300.2 233L260.4 256" />
          <circle cx="454.3" cy="236" r="3" />
          <circle cx="419.6" cy="256" r="3" />
          <circle cx="225.7" cy="236" r="3" />
          <circle cx="260.4" cy="256" r="3" />
        </g>

        <g className="bs-float">
          <g stroke="#b4b1ff" strokeWidth="1.6" strokeLinejoin="round">
            <polygon
              points="239.5,152 340,210 340,232 239.5,174"
              fill="#17162b"
            />
            <polygon
              points="340,210 440.5,152 440.5,174 340,232"
              fill="#121122"
            />
            <polygon
              points="340,94 440.5,152 340,210 239.5,152"
              fill="#1c1b34"
            />
            <polygon
              points="340,106 419.7,152 340,198 260.3,152"
              fill="none"
              stroke="#5a56a8"
              strokeWidth="1"
            />
          </g>
          <g transform="matrix(0.866 0.5 -0.866 0.5 340 152) scale(0.15) translate(-485.5 -484.5)">
            <use href="#bs-mark" fill="url(#bs-logoBase)" />
            <use href="#bs-mark" fill="url(#bs-logoShadow)" />
            <use href="#bs-mark" fill="url(#bs-logoCore)" />
            <use href="#bs-mark" fill="url(#bs-logoLeft)" />
            <use href="#bs-mark" fill="url(#bs-logoRim)" />
          </g>
        </g>

        <g textAnchor="middle">
          <text
            className="bs-label"
            transform="matrix(0.866 0.5 0 1 227.5 277)"
            y="5"
            style={{ fill: "#f2f3f7" }}
          >
            Research
          </text>
          <text
            className="bs-label"
            transform="matrix(0.866 0.5 0 1 227.5 387)"
            y="5"
            style={{ fill: "#cdd0da" }}
          >
            Engineering
          </text>
          <text
            className="bs-label"
            transform="matrix(0.866 0.5 0 1 227.5 497)"
            y="5"
            style={{ fill: "#a9adba" }}
          >
            Systems
          </text>
          <text
            className="bs-small"
            transform="matrix(0.866 -0.5 0 1 452.5 277)"
            y="4"
            style={{ fill: "#8c87ff" }}
          >
            L3
          </text>
          <text
            className="bs-small"
            transform="matrix(0.866 -0.5 0 1 452.5 387)"
            y="4"
            style={{ fill: "#8c87ff" }}
          >
            L2
          </text>
          <text
            className="bs-small"
            transform="matrix(0.866 -0.5 0 1 452.5 497)"
            y="4"
            style={{ fill: "#8c87ff" }}
          >
            L1
          </text>
        </g>
        <g stroke="#767a87" fill="none" strokeDasharray="4 4">
          <path d="M362.5 329L418.8 296.5M486 257.5L542.5 225M362.5 439L418.8 406.5M486 367.5L542.5 335M362.5 549L418.8 516.5M486 477.5L542.5 445" />
        </g>
      </svg>
    </div>
  );
}
