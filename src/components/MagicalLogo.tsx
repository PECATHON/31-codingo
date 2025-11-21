import { motion } from 'motion/react';

export function MagicalLogo() {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      {/* Outer magical circle with stars */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <motion.div
            key={i}
            className="absolute text-amber-400 text-xs"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${angle}deg) translateY(-28px)`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            ⭐
          </motion.div>
        ))}
      </motion.div>

      {/* Middle rotating ring */}
      <motion.div
        className="absolute inset-2 border-4 border-purple-400 rounded-full"
        style={{
          borderStyle: 'dashed',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Mystical book */}
      <svg
        viewBox="0 0 100 100"
        className="relative z-10 w-12 h-12"
        fill="none"
      >
        {/* Book cover - left page */}
        <motion.path
          d="M20 25 L20 75 L50 70 L50 20 Z"
          fill="url(#bookGradientLeft)"
          stroke="#D97706"
          strokeWidth="2"
          animate={{
            d: [
              "M20 25 L20 75 L50 70 L50 20 Z",
              "M15 25 L18 75 L50 70 L50 20 Z",
              "M20 25 L20 75 L50 70 L50 20 Z",
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Book cover - right page */}
        <motion.path
          d="M50 20 L50 70 L80 75 L80 25 Z"
          fill="url(#bookGradientRight)"
          stroke="#D97706"
          strokeWidth="2"
          animate={{
            d: [
              "M50 20 L50 70 L80 75 L80 25 Z",
              "M50 20 L50 70 L82 75 L85 25 Z",
              "M50 20 L50 70 L80 75 L80 25 Z",
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Magical pages effect */}
        <motion.path
          d="M50 25 L50 68"
          stroke="#FCD34D"
          strokeWidth="1"
          strokeDasharray="2,2"
          animate={{
            strokeDashoffset: [0, 20],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Crescent moon on cover */}
        <motion.circle
          cx="35"
          cy="45"
          r="6"
          fill="#FCD34D"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <circle cx="38" cy="45" r="5" fill="url(#bookGradientLeft)" />

        {/* Stars on cover */}
        {[30, 40, 35].map((y, i) => (
          <motion.polygon
            key={i}
            points={`65,${y} 66,${y+2} 68,${y+2} 66.5,${y+3.5} 67,${y+5} 65,${y+4} 63,${y+5} 63.5,${y+3.5} 62,${y+2} 64,${y+2}`}
            fill="#22D3EE"
            animate={{
              scale: [0.8, 1.2, 0.8],
              opacity: [0.5, 1, 0.5],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}

        <defs>
          <linearGradient id="bookGradientLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <linearGradient id="bookGradientRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#E879F9" />
            <stop offset="100%" stopColor="#F0ABFC" />
          </linearGradient>
        </defs>
      </svg>

      {/* Magical sparkles around */}
      <motion.div
        className="absolute -top-1 right-0 text-cyan-300 text-sm"
        animate={{
          scale: [0, 1.5, 0],
          rotate: [0, 180, 360],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ✨
      </motion.div>

      <motion.div
        className="absolute -bottom-1 left-0 text-pink-300 text-sm"
        animate={{
          scale: [0, 1.5, 0],
          rotate: [360, 180, 0],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        ✨
      </motion.div>

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-amber-500/30 to-cyan-500/30 rounded-full blur-xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
}
