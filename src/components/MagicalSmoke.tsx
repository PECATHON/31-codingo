import { motion } from 'motion/react';

export function MagicalSmoke() {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
      {/* Base smoke layer 1 - widest */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 50 }}
        animate={{
          scale: [0, 2, 3.5, 4],
          opacity: [0, 0.9, 0.5, 0],
          y: [50, -100, -250, -450],
        }}
        transition={{ duration: 4, ease: "easeOut" }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2"
      >
        <div className="w-48 h-48 rounded-full bg-gradient-to-t from-cyan-500 via-blue-400 to-transparent blur-3xl" />
      </motion.div>

      {/* Smoke layer 2 - swirling left */}
      <motion.div
        initial={{ scale: 0, opacity: 0, x: 0, y: 50 }}
        animate={{
          scale: [0, 1.5, 2.5, 3],
          opacity: [0, 0.8, 0.4, 0],
          x: [0, -40, -80, -120],
          y: [50, -80, -200, -350],
          rotate: [0, 45, 90, 135],
        }}
        transition={{ duration: 3.5, ease: "easeOut", delay: 0.2 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2"
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-400 blur-2xl" />
      </motion.div>

      {/* Smoke layer 3 - swirling right */}
      <motion.div
        initial={{ scale: 0, opacity: 0, x: 0, y: 50 }}
        animate={{
          scale: [0, 1.5, 2.5, 3],
          opacity: [0, 0.8, 0.4, 0],
          x: [0, 40, 80, 120],
          y: [50, -80, -200, -350],
          rotate: [0, -45, -90, -135],
        }}
        transition={{ duration: 3.5, ease: "easeOut", delay: 0.3 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2"
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-bl from-cyan-400 via-teal-500 to-blue-400 blur-2xl" />
      </motion.div>

      {/* Smoke layer 4 - center column */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 50 }}
        animate={{
          scale: [0, 1, 2, 2.5],
          opacity: [0, 1, 0.6, 0],
          y: [50, -50, -150, -300],
        }}
        transition={{ duration: 3, ease: "easeOut", delay: 0.4 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2"
      >
        <div className="w-40 h-40 rounded-full bg-gradient-to-t from-cyan-600 via-cyan-400 to-blue-300 blur-xl" />
      </motion.div>

      {/* Smoke wisps - smaller details */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 1.5, 0],
            opacity: [0, 0.7, 0.4, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * (30 + i * 10)],
            y: [50, -100 - i * 30, -200 - i * 40],
            rotate: [0, (i % 2 === 0 ? 1 : -1) * 180],
          }}
          transition={{
            duration: 2 + i * 0.3,
            ease: "easeOut",
            delay: 0.5 + i * 0.1,
          }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2"
        >
          <div className="w-16 h-16 rounded-full bg-cyan-300 blur-lg opacity-60" />
        </motion.div>
      ))}

      {/* Sparkles emerging from smoke */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 1.5, 0],
            opacity: [0, 1, 1, 0],
            x: [(Math.random() - 0.5) * 100],
            y: [50, -100 - Math.random() * 300],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            ease: "easeOut",
            delay: 0.3 + Math.random() * 1,
          }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2"
        >
          <div className="w-2 h-2 bg-amber-300 rounded-full" style={{ boxShadow: '0 0 10px #fbbf24' }} />
        </motion.div>
      ))}

      {/* Magical swirl particles */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * 360;
        const radius = 40 + (i % 3) * 20;
        return (
          <motion.div
            key={`swirl-${i}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1, 1, 0],
              opacity: [0, 0.8, 0.8, 0],
              x: [
                0,
                Math.cos((angle * Math.PI) / 180) * radius,
                Math.cos((angle * Math.PI) / 180) * radius * 2,
                Math.cos((angle * Math.PI) / 180) * radius * 3,
              ],
              y: [
                50,
                Math.sin((angle * Math.PI) / 180) * radius - 100,
                Math.sin((angle * Math.PI) / 180) * radius * 2 - 200,
                Math.sin((angle * Math.PI) / 180) * radius * 3 - 300,
              ],
            }}
            transition={{
              duration: 3,
              ease: "easeOut",
              delay: 0.6 + i * 0.05,
            }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2"
          >
            <div className="w-3 h-3 bg-cyan-200 rounded-full blur-sm" />
          </motion.div>
        );
      })}

      {/* Glow burst at the base */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1.5, 2, 0],
          opacity: [0, 1, 0.5, 0],
        }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2"
      >
        <div className="w-64 h-64 rounded-full bg-white blur-3xl opacity-30" />
      </motion.div>
    </div>
  );
}
