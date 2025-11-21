import { motion } from 'motion/react';

export function SandParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Floating sand particles */}
      {[...Array(30)].map((_, i) => {
        const size = Math.random() * 4 + 1;
        const duration = 8 + Math.random() * 10;
        const delay = Math.random() * 5;
        
        return (
          <motion.div
            key={i}
            className="absolute bg-amber-400/30 rounded-full"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 20}%`,
            }}
            animate={{
              y: [`0vh`, `-${100 + Math.random() * 20}vh`],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0, 0.6, 0.8, 0.6, 0],
              scale: [0.5, 1, 1.2, 1, 0.5],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "linear"
            }}
          />
        );
      })}

      {/* Sparkle particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 bg-amber-300 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
