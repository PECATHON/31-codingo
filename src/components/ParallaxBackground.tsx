import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

export function ParallaxBackground() {
  const { scrollY } = useScroll();
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  // Parallax transforms
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 100]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 50]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Enhanced base gradient - Rich Arabian night sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0221] via-[#1a0b2e] via-[#240046] to-[#3c096c]" />

      {/* Radial gradients for depth */}
      <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-gradient-radial from-purple-900/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-radial from-amber-900/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-indigo-900/20 to-transparent rounded-full blur-3xl" />

      {/* Arabic Pattern Corners with enhanced colors */}
      <div className="absolute top-0 left-0 w-80 h-80 opacity-15">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <pattern id="arabicPattern1" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20,0 Q30,10 20,20 Q10,10 20,0 M0,20 Q10,30 20,20 Q10,10 0,20" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#fbbf24"/>
          </pattern>
          <rect width="200" height="200" fill="url(#arabicPattern1)" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-80 h-80 opacity-15 rotate-90">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <pattern id="arabicPattern2" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20,0 Q30,10 20,20 Q10,10 20,0 M0,20 Q10,30 20,20 Q10,10 0,20" fill="none" stroke="#c084fc" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#c084fc"/>
          </pattern>
          <rect width="200" height="200" fill="url(#arabicPattern2)" />
        </svg>
      </div>

      {/* Bottom corners with different colors */}
      <div className="absolute bottom-0 left-0 w-80 h-80 opacity-10 rotate-180">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <pattern id="arabicPattern3" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20,0 Q30,10 20,20 Q10,10 20,0 M0,20 Q10,30 20,20 Q10,10 0,20" fill="none" stroke="#22d3ee" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#22d3ee"/>
          </pattern>
          <rect width="200" height="200" fill="url(#arabicPattern3)" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-80 h-80 opacity-10 -rotate-90">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <pattern id="arabicPattern4" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20,0 Q30,10 20,20 Q10,10 20,0 M0,20 Q10,30 20,20 Q10,10 0,20" fill="none" stroke="#f472b6" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="3" fill="#f472b6"/>
          </pattern>
          <rect width="200" height="200" fill="url(#arabicPattern4)" />
        </svg>
      </div>

      {/* Enhanced Stars Layer 1 (far) */}
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        {Array.from({ length: 200 }).map((_, i) => (
          <motion.div
            key={`star1-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              background: ['#ffffff', '#fbbf24', '#c084fc', '#22d3ee', '#f472b6'][Math.floor(Math.random() * 5)],
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      {/* Shooting stars */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute w-1 h-1 bg-amber-300 rounded-full"
          style={{
            top: `${20 + i * 20}%`,
            left: `-5%`,
          }}
          animate={{
            x: ['0vw', '110vw'],
            y: ['0vh', '50vh'],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 8 + 5,
            ease: 'easeOut',
          }}
        >
          <div className="w-20 h-[2px] bg-gradient-to-r from-amber-300 to-transparent -translate-x-20" />
        </motion.div>
      ))}

      {/* Crescent Moon with enhanced glow */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-24 right-1/4"
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <div className="relative w-36 h-36">
          {/* Multiple glow rings */}
          <motion.div 
            className="absolute inset-0 bg-amber-300/30 rounded-full blur-3xl scale-150"
            animate={{ scale: [1.5, 1.8, 1.5], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div 
            className="absolute inset-0 bg-orange-400/20 rounded-full blur-2xl scale-125"
            animate={{ scale: [1.25, 1.5, 1.25], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          {/* Moon */}
          <svg viewBox="0 0 100 100" className="w-full h-full relative z-10">
            <defs>
              <linearGradient id="moonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="50%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <filter id="moonGlow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Main crescent */}
            <motion.circle 
              cx="50" 
              cy="50" 
              r="35" 
              fill="url(#moonGradient)"
              filter="url(#moonGlow)"
              animate={{ opacity: [0.9, 1, 0.9] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.circle 
              cx="60" 
              cy="50" 
              r="30" 
              fill="#0d0221"
              animate={{ opacity: [1, 0.95, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            {/* Crater details */}
            <circle cx="35" cy="40" r="4" fill="#F59E0B" opacity="0.4" />
            <circle cx="45" cy="55" r="3" fill="#F59E0B" opacity="0.3" />
            <circle cx="40" cy="48" r="2" fill="#FBBF24" opacity="0.5" />
          </svg>
        </div>
      </motion.div>

      {/* Floating sand/dust particles with colors */}
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: ['#fbbf24', '#c084fc', '#22d3ee', '#f472b6', '#4ade80'][particle.id % 5],
              opacity: 0.4,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.2, 0.6, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </motion.div>

      {/* Magical orbs floating */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${10 + i * 12}%`,
            top: `${30 + (i % 3) * 20}%`,
            width: `${40 + Math.random() * 40}px`,
            height: `${40 + Math.random() * 40}px`,
            background: [
              'radial-gradient(circle, rgba(251, 191, 36, 0.3) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(192, 132, 252, 0.3) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(34, 211, 238, 0.3) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(244, 114, 182, 0.3) 0%, transparent 70%)',
            ][i % 4],
            filter: 'blur(20px)',
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-20, 20, -20],
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Desert sand dunes silhouette */}
      <motion.div style={{ y: y3 }} className="absolute bottom-0 left-0 right-0 h-64 opacity-30">
        <svg viewBox="0 0 1200 200" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="duneGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7c2d12" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#1a0b2e" stopOpacity="1"/>
            </linearGradient>
          </defs>
          <path
            d="M0,100 Q150,60 300,100 T600,100 T900,100 T1200,100 L1200,200 L0,200 Z"
            fill="url(#duneGradient)"
          />
          <motion.path
            d="M0,120 Q200,80 400,120 T800,120 T1200,120 L1200,200 L0,200 Z"
            fill="#1a0b2e"
            opacity="0.8"
            animate={{ d: [
              "M0,120 Q200,80 400,120 T800,120 T1200,120 L1200,200 L0,200 Z",
              "M0,115 Q200,85 400,115 T800,115 T1200,115 L1200,200 L0,200 Z",
              "M0,120 Q200,80 400,120 T800,120 T1200,120 L1200,200 L0,200 Z",
            ]}}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </svg>
      </motion.div>

      {/* Twinkling stars layer 2 (closer) */}
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={`star2-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 80}%`,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
              <motion.path
                d="M6,0 L7,4 L11,5 L7,6 L6,10 L5,6 L1,5 L5,4 Z"
                fill={['#fbbf24', '#c084fc', '#22d3ee', '#ffffff'][i % 4]}
                animate={{
                  opacity: [0.4, 1, 0.4],
                  scale: [0.8, 1.2, 0.8],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: Math.random() * 4 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            </svg>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
