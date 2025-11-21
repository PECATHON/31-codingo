import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export function GenieFollower() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const genieX = useMotionValue(0);
  const genieY = useMotionValue(0);
  
  const genieSpringConfig = { damping: 20, stiffness: 100 };
  const genieXSpring = useSpring(genieX, genieSpringConfig);
  const genieYSpring = useSpring(genieY, genieSpringConfig);

  const [showHint, setShowHint] = useState(false);
  const [hint, setHint] = useState('');
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    console.log('🧞 Disney Genie & Magic Lamp Cursor Loaded!');
    
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate velocity
      const vx = e.clientX - lastPosition.x;
      const vy = e.clientY - lastPosition.y;
      setVelocity({ x: vx, y: vy });
      setLastPosition({ x: e.clientX, y: e.clientY });

      // Cursor follows immediately
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Genie follows with offset (trailing behind and below the lamp)
      genieX.set(e.clientX - 40);
      genieY.set(e.clientY + 80);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Show random hints
    const hintInterval = setInterval(() => {
      const hints = ['Scroll ↓', 'Explore the stories', 'Click the cards', 'Login to explore', '✨'];
      const randomHint = hints[Math.floor(Math.random() * hints.length)];
      setHint(randomHint);
      setShowHint(true);
      
      setTimeout(() => setShowHint(false), 3000);
    }, 8000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(hintInterval);
    };
  }, [cursorX, cursorY, genieX, genieY, lastPosition]);

  return (
    <>
      {/* Disney Genie following cursor */}
      <motion.div
        style={{
          x: genieXSpring,
          y: genieYSpring,
        }}
        className="fixed pointer-events-none z-[9998]"
      >
        {/* Swirling smoke particles around genie */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-12 h-12 bg-gradient-to-br from-cyan-400/50 to-blue-500/30 rounded-full blur-xl"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ 
              scale: [1, 2.5, 0],
              opacity: [0.6, 0.3, 0],
              x: Math.sin(i * Math.PI / 4) * 40,
              y: Math.cos(i * Math.PI / 4) * 40,
            }}
            transition={{ 
              duration: 2,
              delay: i * 0.1,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
        ))}

        <motion.div
          animate={{
            rotate: velocity.x * 0.1,
            y: Math.sin(Date.now() * 0.001) * 5, // Gentle floating
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative -translate-x-1/2 -translate-y-1/2"
        >
          {/* Classic Disney Genie */}
          <svg width="120" height="150" viewBox="0 0 120 160" className="drop-shadow-2xl">
            <defs>
              <linearGradient id="genieBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="30%" stopColor="#22D3EE" />
                <stop offset="70%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <linearGradient id="genieDark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#0369A1" />
              </linearGradient>
              <radialGradient id="genieGlow">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#22D3EE" stopOpacity="0"/>
              </radialGradient>
            </defs>

            {/* Magical glow around genie */}
            <motion.ellipse
              cx="60"
              cy="70"
              rx="50"
              ry="65"
              fill="url(#genieGlow)"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.6, 0.9, 0.6]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Wispy smoke tail (no legs!) */}
            <motion.g
              animate={{
                scaleY: [1, 1.05, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {/* Main tail */}
              <motion.path
                d="M60,110 Q55,125 58,140 Q60,150 60,160"
                fill="url(#genieBlue)"
                opacity="0.8"
                animate={{
                  d: [
                    "M60,110 Q55,125 58,140 Q60,150 60,160",
                    "M60,110 Q65,125 62,140 Q60,150 60,160",
                    "M60,110 Q55,125 58,140 Q60,150 60,160"
                  ]
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              {/* Left wisp */}
              <motion.path
                d="M50,115 Q45,130 48,145 Q50,152 52,160"
                fill="url(#genieBlue)"
                opacity="0.6"
                animate={{
                  d: [
                    "M50,115 Q45,130 48,145 Q50,152 52,160",
                    "M50,115 Q42,130 45,145 Q50,152 52,160",
                    "M50,115 Q45,130 48,145 Q50,152 52,160"
                  ]
                }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              {/* Right wisp */}
              <motion.path
                d="M70,115 Q75,130 72,145 Q70,152 68,160"
                fill="url(#genieBlue)"
                opacity="0.6"
                animate={{
                  d: [
                    "M70,115 Q75,130 72,145 Q70,152 68,160",
                    "M70,115 Q78,130 75,145 Q70,152 68,160",
                    "M70,115 Q75,130 72,145 Q70,152 68,160"
                  ]
                }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              {/* Tail swirls */}
              <motion.path
                d="M55,120 Q50,125 52,130"
                stroke="url(#genieDark)"
                strokeWidth="2"
                fill="none"
                opacity="0.5"
                strokeLinecap="round"
                animate={{
                  d: [
                    "M55,120 Q50,125 52,130",
                    "M55,120 Q48,125 50,130",
                    "M55,120 Q50,125 52,130"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.g>

            {/* Big muscular torso */}
            <ellipse
              cx="60"
              cy="75"
              rx="32"
              ry="38"
              fill="url(#genieBlue)"
              stroke="#0369A1"
              strokeWidth="2"
            />
            
            {/* Chest definition */}
            <ellipse cx="60" cy="70" rx="22" ry="15" fill="url(#genieDark)" opacity="0.3"/>
            <path d="M60,70 L60,85" stroke="#0369A1" strokeWidth="2" opacity="0.4"/>

            {/* Red belt/sash */}
            <ellipse cx="60" cy="98" rx="30" ry="8" fill="#DC2626"/>
            <ellipse cx="60" cy="98" rx="28" ry="6" fill="#EF4444"/>

            {/* Left arm - BIG and muscular */}
            <motion.g
              animate={{
                rotate: [-8, -15, -8]
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ transformOrigin: '32px 55px' }}
            >
              {/* Upper arm */}
              <ellipse 
                cx="32" 
                cy="60" 
                rx="12" 
                ry="24" 
                fill="url(#genieBlue)" 
                stroke="#0369A1" 
                strokeWidth="1.5" 
                transform="rotate(-25 32 60)"
              />
              {/* Forearm */}
              <ellipse 
                cx="25" 
                cy="82" 
                rx="10" 
                ry="20" 
                fill="url(#genieBlue)" 
                stroke="#0369A1" 
                strokeWidth="1.5" 
                transform="rotate(-15 25 82)"
              />
              {/* Hand */}
              <circle cx="22" cy="98" r="9" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5"/>
              {/* Gold wrist band */}
              <ellipse cx="24" cy="88" rx="11" ry="5" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5" transform="rotate(-15 24 88)"/>
              <ellipse cx="24" cy="88" rx="9" ry="3" fill="#FCD34D" opacity="0.7" transform="rotate(-15 24 88)"/>
            </motion.g>

            {/* Right arm - BIG and muscular */}
            <motion.g
              animate={{
                rotate: [8, 15, 8]
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
              style={{ transformOrigin: '88px 55px' }}
            >
              {/* Upper arm */}
              <ellipse 
                cx="88" 
                cy="60" 
                rx="12" 
                ry="24" 
                fill="url(#genieBlue)" 
                stroke="#0369A1" 
                strokeWidth="1.5" 
                transform="rotate(25 88 60)"
              />
              {/* Forearm */}
              <ellipse 
                cx="95" 
                cy="82" 
                rx="10" 
                ry="20" 
                fill="url(#genieBlue)" 
                stroke="#0369A1" 
                strokeWidth="1.5" 
                transform="rotate(15 95 82)"
              />
              {/* Hand */}
              <circle cx="98" cy="98" r="9" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5"/>
              {/* Gold wrist band */}
              <ellipse cx="96" cy="88" rx="11" ry="5" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5" transform="rotate(15 96 88)"/>
              <ellipse cx="96" cy="88" rx="9" ry="3" fill="#FCD34D" opacity="0.7" transform="rotate(15 96 88)"/>
            </motion.g>

            {/* Neck */}
            <rect x="52" y="42" width="16" height="8" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5"/>

            {/* Head - big and round */}
            <circle cx="60" cy="32" r="22" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="2"/>

            {/* Face features */}
            {/* Big eyes with whites */}
            <motion.g
              animate={{
                scaleY: [1, 0.1, 1]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <ellipse cx="50" cy="30" rx="5" ry="6" fill="white"/>
              <ellipse cx="50" cy="31" rx="3" ry="4" fill="black"/>
              <circle cx="51" cy="30" r="1.5" fill="white"/>
              
              <ellipse cx="70" cy="30" rx="5" ry="6" fill="white"/>
              <ellipse cx="70" cy="31" rx="3" ry="4" fill="black"/>
              <circle cx="71" cy="30" r="1.5" fill="white"/>
            </motion.g>

            {/* Thick black eyebrows */}
            <path d="M42,22 Q50,19 58,22" stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <path d="M62,22 Q70,19 78,22" stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

            {/* Big friendly smile */}
            <motion.path
              d="M45,40 Q60,50 75,40"
              stroke="black"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              animate={{
                d: [
                  "M45,40 Q60,50 75,40",
                  "M45,40 Q60,52 75,40",
                  "M45,40 Q60,50 75,40"
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            {/* Teeth */}
            <motion.rect 
              x="56" 
              y="42" 
              width="8" 
              height="5" 
              fill="white" 
              rx="1"
              animate={{ y: [42, 43, 42] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />

            {/* Small goatee */}
            <ellipse cx="60" cy="52" rx="3" ry="6" fill="black"/>

            {/* Little top knot on head */}
            <motion.g
              animate={{
                rotate: [-5, 5, -5]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ transformOrigin: '60px 10px' }}
            >
              <path d="M60,10 Q58,5 60,0" stroke="#0369A1" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <circle cx="60" cy="0" r="2" fill="#0369A1"/>
            </motion.g>

            {/* Earring on right ear */}
            <circle cx="82" cy="35" r="3" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5"/>
            <circle cx="82" cy="35" r="1.5" fill="#FCD34D"/>
          </svg>

          {/* Floating sparkles and stars around genie */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              style={{
                top: `${15 + (i * 12)}%`,
                left: `${i % 2 === 0 ? '5%' : '85%'}`,
              }}
              animate={{
                scale: [0, 1.2, 0],
                opacity: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {i % 3 === 0 ? '✨' : i % 3 === 1 ? '⭐' : '💫'}
            </motion.div>
          ))}
        </motion.div>

        {/* Speech bubble hint */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, scale: 0, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-0 left-full ml-6 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-cyan-100 px-5 py-3 rounded-2xl text-base whitespace-nowrap border-2 border-cyan-400/60 shadow-2xl shadow-cyan-500/60"
            >
              <span className="drop-shadow-lg">{hint}</span>
              <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-0 h-0 border-t-[10px] border-b-[10px] border-r-[15px] border-transparent border-r-purple-900" />
              
              {/* Sparkles on bubble */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 bg-cyan-300 rounded-full"
                  style={{
                    top: `${15 + i * 25}%`,
                    right: `${5 + i * 20}%`,
                    boxShadow: '0 0 6px #22D3EE'
                  }}
                  animate={{
                    scale: [0, 2, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.4,
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}