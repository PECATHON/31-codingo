import { motion } from 'motion/react';

interface MagicLampProps {
  isGlowing: boolean;
  onClick: () => void;
}

export function MagicLamp({ isGlowing, onClick }: MagicLampProps) {
  return (
    <motion.div
      onClick={onClick}
      className="cursor-pointer relative"
      whileHover={{ scale: 1.05 }}
      animate={isGlowing ? {
        rotate: [-2, 2, -2, 2, 0],
      } : {}}
      transition={{ duration: 0.5, repeat: isGlowing ? Infinity : 0, repeatDelay: 1 }}
    >
      <svg
        width="400"
        height="300"
        viewBox="0 0 400 300"
        className="w-48 md:w-72 h-auto drop-shadow-2xl"
      >
        <defs>
          {/* Golden gradient for lamp body */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="30%" stopColor="#FDB931" />
            <stop offset="50%" stopColor="#FFED4E" />
            <stop offset="70%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#DAA520" />
          </linearGradient>

          {/* Darker gold for shadows */}
          <linearGradient id="darkGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#8B6914" />
          </linearGradient>

          {/* Shine gradient */}
          <radialGradient id="shine">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#FFED4E" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </radialGradient>

          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main lamp body - elegant curved pot shape */}
        <ellipse 
          cx="200" 
          cy="220" 
          rx="90" 
          ry="35" 
          fill="url(#darkGold)" 
          opacity="0.6"
        />
        
        {/* Bottom base */}
        <path
          d="M 140 220 Q 140 240 200 240 Q 260 240 260 220"
          fill="url(#goldGradient)"
          stroke="#B8860B"
          strokeWidth="2"
        />

        {/* Main rounded body */}
        <ellipse
          cx="200"
          cy="180"
          rx="80"
          ry="60"
          fill="url(#goldGradient)"
          stroke="#DAA520"
          strokeWidth="3"
          filter={isGlowing ? "url(#glow)" : ""}
        />

        {/* Body decorative band */}
        <ellipse
          cx="200"
          cy="180"
          rx="75"
          ry="8"
          fill="url(#darkGold)"
          opacity="0.6"
        />

        {/* Ornamental patterns */}
        <path
          d="M 150 170 Q 160 165 170 170 Q 180 165 190 170 Q 200 165 210 170 Q 220 165 230 170 Q 240 165 250 170"
          fill="none"
          stroke="#8B6914"
          strokeWidth="2"
        />

        {/* Top neck */}
        <path
          d="M 180 140 Q 180 120 200 120 Q 220 120 220 140"
          fill="url(#goldGradient)"
          stroke="#DAA520"
          strokeWidth="2"
        />

        {/* Spout opening - where smoke comes from */}
        <ellipse
          cx="200"
          cy="120"
          rx="20"
          ry="8"
          fill="#4A3C1C"
          stroke="#8B6914"
          strokeWidth="2"
        />
        <ellipse
          cx="200"
          cy="118"
          rx="18"
          ry="6"
          fill="#1a1410"
        />

        {/* Long elegant spout */}
        <path
          d="M 120 160 Q 100 150 90 140 Q 85 135 85 130 L 80 128 Q 75 127 75 125"
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 120 160 Q 100 150 90 140 Q 85 135 85 130 L 80 128 Q 75 127 75 125"
          fill="none"
          stroke="#B8860B"
          strokeWidth="8"
          strokeLinecap="round"
        />
        
        {/* Spout opening detail */}
        <ellipse cx="76" cy="125" rx="6" ry="4" fill="#4A3C1C" />

        {/* Handle on opposite side */}
        <path
          d="M 280 160 Q 300 155 310 165 Q 315 175 310 185 Q 300 195 280 190"
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 280 160 Q 300 155 310 165 Q 315 175 310 185 Q 300 195 280 190"
          fill="none"
          stroke="#B8860B"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Ornamental top lid */}
        <ellipse
          cx="200"
          cy="120"
          rx="25"
          ry="10"
          fill="url(#goldGradient)"
          stroke="#DAA520"
          strokeWidth="2"
        />
        
        {/* Top knob */}
        <circle
          cx="200"
          cy="110"
          r="8"
          fill="url(#goldGradient)"
          stroke="#DAA520"
          strokeWidth="2"
        />
        <circle
          cx="200"
          cy="105"
          r="5"
          fill="#8B6914"
        />

        {/* Shine highlights */}
        <ellipse
          cx="170"
          cy="170"
          rx="25"
          ry="35"
          fill="url(#shine)"
          opacity="0.5"
        />
        <ellipse
          cx="190"
          cy="150"
          rx="15"
          ry="20"
          fill="#FFFFFF"
          opacity="0.4"
        />

        {/* Decorative gems */}
        <circle cx="200" cy="190" r="5" fill="#FF6B6B" opacity="0.8" />
        <circle cx="180" cy="185" r="4" fill="#4ECDC4" opacity="0.8" />
        <circle cx="220" cy="185" r="4" fill="#95E1D3" opacity="0.8" />
      </svg>

      {/* Glow effect when active */}
      {isGlowing && (
        <motion.div
          className="absolute inset-0"
          animate={{
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="absolute inset-0 bg-amber-400 blur-3xl opacity-50 rounded-full" />
          <div className="absolute inset-0 bg-yellow-300 blur-2xl opacity-30 rounded-full" />
        </motion.div>
      )}
    </motion.div>
  );
}