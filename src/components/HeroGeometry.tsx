"use client";

import { motion } from "motion/react";

export function HeroGeometry() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[320px] sm:h-[380px] lg:h-[440px] select-none pointer-events-none"
    >
      {/* Subtle radial depth behind the schematic */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 52% 50%, rgba(119, 114, 232, 0.045) 0%, rgba(15, 16, 17, 0.45) 45%, transparent 72%)",
        }}
      />

      {/* Dual-scale fine technical grid masked at edges */}
      <div
        className="absolute inset-0 bg-technical-grid-fine opacity-90"
        style={{
          maskImage:
            "radial-gradient(ellipse 76% 74% at 52% 50%, black 25%, transparent 96%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 74% at 52% 50%, black 25%, transparent 96%)",
        }}
      />

      {/* Precision systems-architecture schematic */}
      <svg
        viewBox="0 0 520 440"
        fill="none"
        className="relative w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bsPlaneFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#141618" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0F1011" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="bsBusGlow" x1="120" y1="220" x2="400" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#24262A" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#7772E8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#24262A" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer calibrated boundary */}
        <motion.rect
          x="56"
          y="42"
          width="408"
          height="356"
          rx="2"
          stroke="#1D1F23"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />

        {/* Corner registration marks (+) */}
        <g stroke="#4A4F59" strokeWidth="1">
          <path d="M51 42 H61 M56 37 V47" />
          <path d="M459 42 H469 M464 37 V47" />
          <path d="M51 398 H61 M56 393 V403" />
          <path d="M459 398 H469 M464 393 V403" />
        </g>

        {/* Primary orthogonal axes with fine ticks */}
        <line
          x1="260"
          y1="24"
          x2="260"
          y2="416"
          stroke="#1E2025"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <line
          x1="36"
          y1="220"
          x2="484"
          y2="220"
          stroke="#1E2025"
          strokeWidth="1"
          strokeDasharray="2 4"
        />

        {/* Calibrated axis tick marks */}
        <g stroke="#2C3036" strokeWidth="1">
          <line x1="256" y1="100" x2="264" y2="100" />
          <line x1="256" y1="140" x2="264" y2="140" />
          <line x1="256" y1="300" x2="264" y2="300" />
          <line x1="256" y1="340" x2="264" y2="340" />
          <line x1="140" y1="216" x2="140" y2="224" />
          <line x1="180" y1="216" x2="180" y2="224" />
          <line x1="340" y1="216" x2="340" y2="224" />
          <line x1="380" y1="216" x2="380" y2="224" />
        </g>

        {/* Layer 03 (Rear plane — Research Foundation) */}
        <motion.path
          d="M188 92 H388 V248 H188 Z"
          stroke="#24262A"
          strokeWidth="1"
          fill="#0B0C0E"
          fillOpacity="0.45"
          initial={{ opacity: 0, x: 8, y: -6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Layer 02 (Middle plane — Systems Architecture) */}
        <motion.path
          d="M156 124 H364 V292 H156 Z"
          stroke="#2E3138"
          strokeWidth="1"
          fill="url(#bsPlaneFill)"
          initial={{ opacity: 0, x: 4, y: -3 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Layer 01 (Foreground structural frame — Product Interface) */}
        <motion.path
          d="M124 156 H332 V324 H124 Z"
          stroke="#3A3E46"
          strokeWidth="1"
          fill="#08090A"
          fillOpacity="0.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Depth connectors linking the three architectural planes */}
        <motion.g
          stroke="#2A2D33"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <line x1="124" y1="156" x2="188" y2="92" />
          <line x1="332" y1="156" x2="388" y2="92" />
          <line x1="332" y1="324" x2="388" y2="248" />
        </motion.g>

        {/* Chamfered signal / data routing bus */}
        <motion.path
          d="M92 272 H144 L176 240 H260"
          stroke="#3E434D"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M260 220 H344 L376 188 H428"
          stroke="#3E434D"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Subtle active signal trace with restrained violet accent */}
        <motion.path
          d="M176 240 H260 V220 H344"
          stroke="url(#bsBusGlow)"
          strokeWidth="1.25"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Concentric precision reticle centered at (260, 220) */}
        <motion.circle
          cx="260"
          cy="220"
          r="58"
          stroke="#282B31"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ opacity: 0, rotate: -12 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="260"
          cy="220"
          r="34"
          stroke="#3A3E46"
          strokeWidth="1"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Structural alignment nodes */}
        <g>
          <circle cx="124" cy="156" r="2.5" fill="#08090A" stroke="#737984" strokeWidth="1.2" />
          <circle cx="332" cy="156" r="2.5" fill="#08090A" stroke="#737984" strokeWidth="1.2" />
          <circle cx="332" cy="324" r="2.5" fill="#08090A" stroke="#737984" strokeWidth="1.2" />
          <circle cx="188" cy="92" r="2.5" fill="#08090A" stroke="#4A4F59" strokeWidth="1.2" />
          <circle cx="388" cy="92" r="2.5" fill="#08090A" stroke="#4A4F59" strokeWidth="1.2" />
          <circle cx="176" cy="240" r="2.5" fill="#08090A" stroke="#A0A5AE" strokeWidth="1.2" />
          <circle cx="344" cy="220" r="2.5" fill="#08090A" stroke="#A0A5AE" strokeWidth="1.2" />
          <circle cx="92" cy="272" r="2" fill="#737984" />
          <circle cx="428" cy="188" r="2" fill="#737984" />
        </g>

        {/* Restrained violet core node + subtle breathing ring */}
        <motion.circle
          cx="260"
          cy="220"
          r="13"
          stroke="#7772E8"
          strokeWidth="1"
          animate={{ opacity: [0.18, 0.42, 0.18], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "260px 220px" }}
        />
        <circle cx="260" cy="220" r="3.5" fill="#7772E8" />

        {/* Technical annotations (ultra-restrained monospace) */}
        <text
          x="68"
          y="33"
          fill="#636973"
          fontSize="9.5"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="0.1em"
        >
          SYS.ARCH // 01
        </text>
        <text
          x="368"
          y="33"
          fill="#525761"
          fontSize="9.5"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="0.08em"
        >
          X:260 Y:220
        </text>
        <text
          x="198"
          y="83"
          fill="#525761"
          fontSize="8.5"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="0.1em"
        >
          L3 · RESEARCH
        </text>
        <text
          x="132"
          y="340"
          fill="#636973"
          fontSize="8.5"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="0.1em"
        >
          L1 · SYSTEMS
        </text>
        <text
          x="366"
          y="412"
          fill="#636973"
          fontSize="9.5"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="0.1em"
        >
          SCALE.INDEX_V2
        </text>
      </svg>
    </div>
  );
}
