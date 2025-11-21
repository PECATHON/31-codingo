import { motion } from 'motion/react';

export function ArabianLogo() {
  return (
    <div className="relative w-14 h-14 flex items-center justify-center">
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-purple-500 to-cyan-400 blur-md"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 8, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity }
        }}
      />
      
      {/* Magic lamp shape */}
      <svg 
        viewBox="0 0 100 100" 
        className="relative z-10 w-full h-full"
        fill="none"
      >
        {/* Lamp body - Golden gradient */}
        <motion.path
          d="M50 20 L35 50 Q30 60 35 70 L45 85 Q50 90 55 85 L65 70 Q70 60 65 50 L50 20Z"
          fill="url(#goldGradient)"
          stroke="url(#borderGradient)"
          strokeWidth="2"
          animate={{
            filter: [
              'drop-shadow(0 0 5px rgba(251, 191, 36, 0.8))',
              'drop-shadow(0 0 15px rgba(251, 191, 36, 1))',
              'drop-shadow(0 0 5px rgba(251, 191, 36, 0.8))'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Lamp spout */}
        <motion.path
          d="M35 50 Q25 50 20 45 L15 43 Q12 42 15 40 L20 38 Q25 35 35 38"
          fill="url(#spoutGradient)"
          stroke="#D97706"
          strokeWidth="1.5"
          animate={{ x: [-1, 0, -1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Lamp handle */}
        <motion.path
          d="M65 45 Q75 40 80 45 Q82 48 80 50 Q75 55 65 52"
          fill="none"
          stroke="url(#handleGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={{ rotate: [0, 2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '65px 48px' }}
        />
        
        {/* Mystical smoke */}
        <motion.path
          d="M50 15 Q45 10 48 5 Q52 8 50 15"
          fill="url(#smokeGradient)"
          opacity="0.8"
          animate={{
            d: [
              "M50 15 Q45 10 48 5 Q52 8 50 15",
              "M50 15 Q55 10 52 5 Q48 8 50 15",
              "M50 15 Q45 10 48 5 Q52 8 50 15"
            ],
            opacity: [0.6, 0.9, 0.6]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Star accent */}
        <motion.circle
          cx="55"
          cy="60"
          r="2"
          fill="#FCD34D"
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          
          <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          
          <linearGradient id="spoutGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FCD34D" />
          </linearGradient>
          
          <linearGradient id="handleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          
          <linearGradient id="smokeGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Sparkle effects */}
      <motion.div
        className="absolute -top-1 -right-1 text-amber-300 text-xs"
        animate={{ 
          scale: [0, 1.5, 0],
          rotate: [0, 180, 360],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ✦
      </motion.div>
      
      <motion.div
        className="absolute -bottom-1 -left-1 text-purple-300 text-xs"
        animate={{ 
          scale: [0, 1.5, 0],
          rotate: [360, 180, 0],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        ✦
      </motion.div>
    </div>
  );
}
