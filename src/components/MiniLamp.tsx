import { motion } from 'motion/react';

export function MiniLamp() {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="relative"
    >
      <svg width="80" height="100" viewBox="0 0 160 200" className="drop-shadow-2xl">
        <defs>
          {/* Gold gradient */}
          <linearGradient id="miniGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="miniGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Base */}
        <ellipse cx="80" cy="180" rx="35" ry="8" fill="url(#miniGold)" opacity="0.7" />

        {/* Body */}
        <path
          d="M 50 180 Q 45 140 50 110 L 110 110 Q 115 140 110 180 Z"
          fill="url(#miniGold)"
          filter="url(#miniGlow)"
        />

        {/* Spout */}
        <path
          d="M 110 130 Q 135 125 145 115 Q 148 110 145 105 Q 140 100 130 105 L 110 120"
          fill="url(#miniGold)"
          filter="url(#miniGlow)"
        />

        {/* Handle */}
        <path
          d="M 50 140 Q 30 145 25 160 Q 23 170 30 175 Q 35 178 40 170 L 50 155"
          fill="url(#miniGold)"
          filter="url(#miniGlow)"
        />

        {/* Lid */}
        <ellipse cx="80" cy="110" rx="30" ry="12" fill="url(#miniGold)" filter="url(#miniGlow)" />
        <ellipse cx="80" cy="105" rx="20" ry="15" fill="#FBBF24" />
        
        {/* Knob */}
        <circle cx="80" cy="95" r="8" fill="url(#miniGold)" filter="url(#miniGlow)" />
        <circle cx="80" cy="95" r="5" fill="#DC2626" />

        {/* Decorative bands */}
        <path
          d="M 50 130 Q 80 125 110 130"
          stroke="#F59E0B"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M 50 150 Q 80 145 110 150"
          stroke="#F59E0B"
          strokeWidth="2"
          fill="none"
        />

        {/* Sparkles */}
        <motion.circle
          cx="40"
          cy="120"
          r="3"
          fill="#FDE68A"
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 0
          }}
        />
        <motion.circle
          cx="120"
          cy="135"
          r="3"
          fill="#FDE68A"
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 0.7
          }}
        />
        <motion.circle
          cx="80"
          cy="170"
          r="3"
          fill="#FDE68A"
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 1.4
          }}
        />
      </svg>

      {/* Magical glow */}
      <motion.div
        className="absolute inset-0 bg-amber-400 blur-2xl opacity-30"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
    </motion.div>
  );
}
