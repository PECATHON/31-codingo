import { motion } from 'motion/react';

interface BetterGenieProps {
  size?: 'small' | 'large';
}

export function BetterGenie({ size = 'large' }: BetterGenieProps) {
  const scale = size === 'large' ? 1 : 0.35;
  const width = 280 * scale;
  const height = 400 * scale;

  return (
    <motion.div
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 280 400"
        className="drop-shadow-2xl"
        style={{ filter: 'drop-shadow(0 0 25px rgba(56, 178, 172, 0.7))' }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4FD1C5" />
            <stop offset="50%" stopColor="#38B2AC" />
            <stop offset="100%" stopColor="#319795" />
          </linearGradient>

          <linearGradient id="bodyHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B2F5EA" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#4FD1C5" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="smokeTail" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38B2AC" />
            <stop offset="50%" stopColor="#4FD1C5" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#B2F5EA" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          <radialGradient id="gemGradient">
            <stop offset="0%" stopColor="#FECACA" />
            <stop offset="50%" stopColor="#F87171" />
            <stop offset="100%" stopColor="#DC2626" />
          </radialGradient>

          {/* Filters */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="softGlow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Swirling smoke tail - flowing design */}
        <g opacity="0.9">
          <motion.path
            d="M 140 320 Q 130 340 125 360 Q 120 380 130 395 Q 145 405 140 400"
            fill="url(#smokeTail)"
            animate={{
              d: [
                "M 140 320 Q 130 340 125 360 Q 120 380 130 395 Q 145 405 140 400",
                "M 140 320 Q 135 345 120 365 Q 115 385 125 398 Q 140 408 140 400",
                "M 140 320 Q 130 340 125 360 Q 120 380 130 395 Q 145 405 140 400",
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <motion.path
            d="M 140 320 Q 150 340 155 360 Q 160 380 150 395 Q 135 405 140 400"
            fill="url(#smokeTail)"
            opacity="0.7"
            animate={{
              d: [
                "M 140 320 Q 150 340 155 360 Q 160 380 150 395 Q 135 405 140 400",
                "M 140 320 Q 145 345 160 365 Q 165 385 155 398 Q 140 408 140 400",
                "M 140 320 Q 150 340 155 360 Q 160 380 150 395 Q 135 405 140 400",
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* Central tail */}
          <ellipse cx="140" cy="350" rx="20" ry="50" fill="url(#smokeTail)" opacity="0.8" />
        </g>

        {/* Main body - pear shaped */}
        <ellipse cx="140" cy="240" rx="65" ry="80" fill="url(#bodyGradient)" filter="url(#glow)" />
        
        {/* Body highlight */}
        <ellipse cx="110" cy="220" rx="25" ry="35" fill="url(#bodyHighlight)" opacity="0.6" />

        {/* Chest */}
        <ellipse cx="140" cy="180" rx="55" ry="50" fill="url(#bodyGradient)" filter="url(#glow)" />
        
        {/* Chest muscles definition */}
        <path d="M 110 165 Q 110 180 115 190" stroke="#2C7A7B" strokeWidth="2" opacity="0.3" fill="none" />
        <path d="M 170 165 Q 170 180 165 190" stroke="#2C7A7B" strokeWidth="2" opacity="0.3" fill="none" />

        {/* Golden belt */}
        <g filter="url(#glow)">
          <ellipse cx="140" cy="200" rx="60" ry="10" fill="url(#goldGradient)" />
          <rect x="125" y="196" width="30" height="8" rx="3" fill="#FBBF24" />
          <circle cx="140" cy="200" r="5" fill="url(#gemGradient)" />
        </g>

        {/* Arms - strong and curved */}
        <g>
          {/* Right arm */}
          <path
            d="M 85 165 Q 50 175 40 200 Q 35 215 45 220 L 85 195"
            fill="url(#bodyGradient)"
            filter="url(#glow)"
          />
          {/* Right hand */}
          <circle cx="42" cy="218" r="15" fill="url(#bodyGradient)" />
          <circle cx="35" cy="225" r="6" fill="#4FD1C5" />
          <circle cx="42" cy="230" r="6" fill="#4FD1C5" />
          <circle cx="49" cy="225" r="6" fill="#4FD1C5" />

          {/* Left arm */}
          <path
            d="M 195 165 Q 230 175 240 200 Q 245 215 235 220 L 195 195"
            fill="url(#bodyGradient)"
            filter="url(#glow)"
          />
          {/* Left hand */}
          <circle cx="238" cy="218" r="15" fill="url(#bodyGradient)" />
          <circle cx="231" cy="225" r="6" fill="#4FD1C5" />
          <circle cx="238" cy="230" r="6" fill="#4FD1C5" />
          <circle cx="245" cy="225" r="6" fill="#4FD1C5" />
        </g>

        {/* Golden wrist bands */}
        <g filter="url(#glow)">
          <ellipse cx="75" cy="185" rx="12" ry="16" fill="url(#goldGradient)" />
          <ellipse cx="205" cy="185" rx="12" ry="16" fill="url(#goldGradient)" />
        </g>

        {/* Neck */}
        <rect x="120" y="150" width="40" height="15" rx="8" fill="url(#bodyGradient)" />

        {/* Head - round and friendly */}
        <circle cx="140" cy="100" r="50" fill="url(#bodyGradient)" filter="url(#glow)" />
        
        {/* Face highlight */}
        <ellipse cx="120" cy="90" rx="20" ry="25" fill="url(#bodyHighlight)" opacity="0.5" />

        {/* Ears */}
        <ellipse cx="95" cy="100" rx="8" ry="12" fill="url(#bodyGradient)" />
        <ellipse cx="185" cy="100" rx="8" ry="12" fill="url(#bodyGradient)" />

        {/* Eyes - large and friendly */}
        <g filter="url(#softGlow)">
          {/* Left eye */}
          <ellipse cx="120" cy="95" rx="12" ry="16" fill="#FFFFFF" />
          <ellipse cx="121" cy="98" rx="8" ry="12" fill="#1F2937" />
          <circle cx="122" cy="100" r="6" fill="#000000" />
          <motion.circle
            cx="123"
            cy="97"
            r="3"
            fill="#FFFFFF"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 4 }}
          />

          {/* Right eye */}
          <ellipse cx="160" cy="95" rx="12" ry="16" fill="#FFFFFF" />
          <ellipse cx="159" cy="98" rx="8" ry="12" fill="#1F2937" />
          <circle cx="158" cy="100" r="6" fill="#000000" />
          <motion.circle
            cx="157"
            cy="97"
            r="3"
            fill="#FFFFFF"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 4 }}
          />
        </g>

        {/* Eyebrows - expressive */}
        <path d="M 105 78 Q 120 73 132 76" stroke="#234E52" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 148 76 Q 160 73 175 78" stroke="#234E52" strokeWidth="4" strokeLinecap="round" fill="none" />

        {/* Nose */}
        <ellipse cx="140" cy="105" rx="6" ry="9" fill="#2C7A7B" opacity="0.4" />

        {/* Big smile */}
        <motion.path
          d="M 115 120 Q 140 135 165 120"
          stroke="#234E52"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          animate={{
            d: [
              "M 115 120 Q 140 135 165 120",
              "M 115 120 Q 140 138 165 120",
              "M 115 120 Q 140 135 165 120"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Teeth */}
        <path d="M 125 125 Q 140 133 155 125" fill="#FFFFFF" />
        <rect x="137" y="127" width="6" height="6" fill="#F9FAFB" rx="1" />

        {/* Turban - purple and majestic */}
        <g filter="url(#glow)">
          {/* Main turban */}
          <ellipse cx="140" cy="58" rx="52" ry="20" fill="#9333EA" />
          <path
            d="M 88 58 Q 88 35 140 30 Q 192 35 192 58"
            fill="#A855F7"
          />
          
          {/* Turban wraps */}
          <ellipse cx="140" cy="53" rx="48" ry="7" fill="#C084FC" opacity="0.6" />
          <ellipse cx="140" cy="63" rx="48" ry="7" fill="#7C3AED" opacity="0.5" />

          {/* Center jewel - large and beautiful */}
          <circle cx="140" cy="45" r="16" fill="url(#goldGradient)" />
          <circle cx="140" cy="45" r="12" fill="url(#gemGradient)" />
          <circle cx="140" cy="45" r="7" fill="#FEE2E2" opacity="0.8" />
          <motion.circle
            cx="140"
            cy="45"
            r="10"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1"
            opacity="0.6"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 0.2, 0.6]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Side ornaments */}
          <circle cx="110" cy="55" r="4" fill="#FBBF24" />
          <circle cx="170" cy="55" r="4" fill="#FBBF24" />
        </g>

        {/* Feather - elegant */}
        <motion.g
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ transformOrigin: "165px 35px" }}
        >
          <path
            d="M 165 50 Q 180 30 188 12"
            stroke="#EC4899"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="190" cy="10" rx="8" ry="12" fill="#F472B6" opacity="0.8" />
          <ellipse cx="188" cy="8" rx="4" ry="6" fill="#FDE68A" opacity="0.6" />
        </motion.g>

        {/* Magical sparkles around genie */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * 360;
          const radius = 85;
          const x = 140 + Math.cos((angle * Math.PI) / 180) * radius;
          const y = 100 + Math.sin((angle * Math.PI) / 180) * radius;
          
          return (
            <motion.g key={i}>
              <motion.circle
                cx={x}
                cy={y}
                r="3"
                fill="#FCD34D"
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.25,
                }}
              />
            </motion.g>
          );
        })}
      </svg>
    </motion.div>
  );
}
