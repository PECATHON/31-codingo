import { motion } from 'motion/react';

export function EnhancedSmoke() {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none z-20">
      {/* Main smoke clouds - multiple layers */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`smoke-${i}`}
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          initial={{ 
            scale: 0.5,
            opacity: 0,
            y: 100,
            x: (Math.random() - 0.5) * 100
          }}
          animate={{
            scale: [0.5, 2 + i * 0.3, 3 + i * 0.5],
            opacity: [0, 0.8, 0],
            y: [100, -150 - i * 50, -300 - i * 80],
            x: [
              (Math.random() - 0.5) * 100,
              (Math.random() - 0.5) * 150,
              (Math.random() - 0.5) * 200
            ],
            rotate: [0, Math.random() * 360, Math.random() * 720],
          }}
          transition={{
            duration: 3 + i * 0.3,
            delay: i * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200">
            <defs>
              <radialGradient id={`smokeGradient${i}`}>
                <stop offset="0%" stopColor="#38B2AC" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#4FD1C5" stopOpacity="0.6" />
                <stop offset="70%" stopColor="#81E6D9" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#B2F5EA" stopOpacity="0" />
              </radialGradient>
              <filter id={`blur${i}`}>
                <feGaussianBlur in="SourceGraphic" stdDeviation={8 + i * 2} />
              </filter>
            </defs>
            <circle
              cx="100"
              cy="100"
              r={60 + i * 10}
              fill={`url(#smokeGradient${i})`}
              filter={`url(#blur${i})`}
            />
          </svg>
        </motion.div>
      ))}

      {/* Swirling smoke tendrils */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`tendril-${i}`}
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          initial={{ 
            opacity: 0,
            y: 80,
            x: 0,
            pathLength: 0
          }}
          animate={{
            opacity: [0, 0.6, 0.4, 0],
            y: [80, -100, -200, -350],
            x: [
              0,
              Math.sin((i / 12) * Math.PI * 2) * 100,
              Math.sin((i / 12) * Math.PI * 2 + Math.PI) * 150,
              Math.sin((i / 12) * Math.PI * 2 + Math.PI * 2) * 80
            ],
            scale: [0.5, 1.2, 1.5, 0.8],
            rotate: [0, 180 + i * 30, 360 + i * 60],
          }}
          transition={{
            duration: 2.5 + i * 0.2,
            delay: i * 0.08,
            ease: "easeOut",
          }}
        >
          <svg width="60" height="120" viewBox="0 0 60 120">
            <defs>
              <linearGradient id={`tendrilGradient${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2C7A7B" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#38B2AC" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#81E6D9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M 30 120 Q ${20 + Math.random() * 20} 80, 30 40 Q ${40 + Math.random() * 20} 20, 30 0`}
              stroke={`url(#tendrilGradient${i})`}
              strokeWidth={8 + Math.random() * 4}
              fill="none"
              strokeLinecap="round"
              filter="blur(3px)"
            />
          </svg>
        </motion.div>
      ))}

      {/* Glowing particles in smoke */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute bottom-0 left-1/2 w-2 h-2 bg-cyan-300 rounded-full"
          initial={{
            opacity: 0,
            scale: 0,
            y: 100,
            x: 0,
          }}
          animate={{
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1.5, 1, 0],
            y: [100, -50 - Math.random() * 150, -200 - Math.random() * 200],
            x: [
              0,
              (Math.random() - 0.5) * 200,
              (Math.random() - 0.5) * 250
            ],
          }}
          transition={{
            duration: 2 + Math.random(),
            delay: i * 0.05,
            ease: "easeOut",
          }}
          style={{
            boxShadow: '0 0 15px rgba(56, 178, 172, 0.8)',
          }}
        />
      ))}

      {/* Magical sparkles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute bottom-0 left-1/2"
          initial={{
            opacity: 0,
            scale: 0,
            y: 90,
            x: 0,
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1.5, 0],
            y: [90, -80 - Math.random() * 120, -180 - Math.random() * 180],
            x: [
              0,
              (Math.random() - 0.5) * 180,
              (Math.random() - 0.5) * 220
            ],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2.5 + Math.random() * 0.5,
            delay: i * 0.06,
            ease: "easeOut",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12">
            <path
              d="M6 0L7 5L12 6L7 7L6 12L5 7L0 6L5 5Z"
              fill="#FFD700"
              filter="blur(1px)"
            />
          </svg>
        </motion.div>
      ))}

      {/* Energy burst rings */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute bottom-32 left-1/2 -translate-x-1/2"
          initial={{
            scale: 0,
            opacity: 0,
          }}
          animate={{
            scale: [0, 2 + i * 0.5, 4 + i],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 2,
            delay: i * 0.15,
            ease: "easeOut",
          }}
        >
          <div 
            className="w-40 h-40 rounded-full border-4 border-cyan-400"
            style={{
              boxShadow: '0 0 30px rgba(56, 178, 172, 0.6)',
            }}
          />
        </motion.div>
      ))}

      {/* Glow base */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: [0, 1.5, 2],
          opacity: [0, 0.8, 0],
        }}
        transition={{ duration: 2.5, ease: "easeOut" }}
      />
    </div>
  );
}
