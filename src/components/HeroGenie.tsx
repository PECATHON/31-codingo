import { motion } from 'motion/react';

export function HeroGenie() {
  return (
    <div className="fixed bottom-8 right-8 z-50 pointer-events-none">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative"
      >
        {/* Magical Lamp */}
        <motion.div 
          className="relative"
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, -3, 0, 3, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg width="180" height="140" viewBox="0 0 180 140" className="drop-shadow-2xl">
            <defs>
              <linearGradient id="lampGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="30%" stopColor="#FBBF24" />
                <stop offset="70%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <filter id="lampGlow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <radialGradient id="lampShine">
                <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.9"/>
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.3"/>
              </radialGradient>
            </defs>
            
            {/* Lamp glow */}
            <motion.ellipse 
              cx="90" 
              cy="85" 
              rx="60" 
              ry="40" 
              fill="#FBBF24" 
              opacity="0.3"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              filter="blur(15px)"
            />
            
            {/* Lamp base */}
            <ellipse
              cx="90"
              cy="115"
              rx="35"
              ry="10"
              fill="#92400E"
            />
            <ellipse
              cx="90"
              cy="115"
              rx="32"
              ry="8"
              fill="url(#lampGold)"
            />
            
            {/* Main lamp body */}
            <path
              d="M90,50 Q110,60 115,80 Q115,95 105,105 L75,105 Q65,95 65,80 Q70,60 90,50 Z"
              fill="url(#lampGold)"
              filter="url(#lampGlow)"
              stroke="#92400E"
              strokeWidth="2.5"
            />
            
            {/* Lamp details/bands */}
            <ellipse cx="90" cy="70" rx="22" ry="5" fill="#D97706" opacity="0.6"/>
            <ellipse cx="90" cy="90" rx="25" ry="5" fill="#D97706" opacity="0.6"/>
            
            {/* Lamp spout */}
            <path
              d="M115,70 Q130,68 140,72 Q143,74 141,76 Q130,79 115,76 Z"
              fill="url(#lampGold)"
              stroke="#92400E"
              strokeWidth="2"
            />
            
            {/* Lamp handle */}
            <path
              d="M70,70 Q60,65 55,65 Q52,65 52,68 Q52,71 55,71 Q60,71 70,76 Z"
              fill="url(#lampGold)"
              stroke="#92400E"
              strokeWidth="2"
            />
            
            {/* Lamp lid */}
            <ellipse
              cx="90"
              cy="50"
              rx="20"
              ry="8"
              fill="url(#lampGold)"
              stroke="#92400E"
              strokeWidth="2"
            />
            <ellipse
              cx="90"
              cy="48"
              rx="18"
              ry="6"
              fill="#FCD34D"
              opacity="0.7"
            />
            
            {/* Lid knob */}
            <circle cx="90" cy="45" r="5" fill="url(#lampGold)" stroke="#92400E" strokeWidth="1.5"/>
            <circle cx="90" cy="44" r="3" fill="#FEF3C7" opacity="0.8"/>
            
            {/* Shine/highlight on lamp */}
            <ellipse
              cx="100"
              cy="75"
              rx="12"
              ry="20"
              fill="url(#lampShine)"
              opacity="0.6"
            />
            <ellipse
              cx="102"
              cy="70"
              rx="6"
              ry="10"
              fill="white"
              opacity="0.5"
            />
          </svg>
        </motion.div>

        {/* Magical smoke coming out of lamp */}
        <motion.div 
          className="absolute -top-32 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <svg width="120" height="180" viewBox="0 0 120 180" className="overflow-visible">
            <defs>
              <linearGradient id="smokeGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.2"/>
                <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.6"/>
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.9"/>
              </linearGradient>
            </defs>
            
            {/* Smoke trail */}
            <motion.path
              d="M60,180 Q55,160 60,140 Q65,120 60,100 Q58,80 60,60 Q60,40 60,20 Q60,10 60,0"
              fill="none"
              stroke="url(#smokeGradient)"
              strokeWidth="35"
              strokeLinecap="round"
              filter="blur(8px)"
              opacity="0.5"
              animate={{
                d: [
                  "M60,180 Q55,160 60,140 Q65,120 60,100 Q58,80 60,60 Q60,40 60,20 Q60,10 60,0",
                  "M60,180 Q65,160 60,140 Q55,120 60,100 Q62,80 60,60 Q60,40 60,20 Q60,10 60,0",
                  "M60,180 Q55,160 60,140 Q65,120 60,100 Q58,80 60,60 Q60,40 60,20 Q60,10 60,0"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.path
              d="M60,180 Q58,160 60,140 Q62,120 60,100 Q60,80 60,60 Q60,40 60,20 Q60,10 60,0"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="25"
              strokeLinecap="round"
              filter="blur(5px)"
              opacity="0.6"
              animate={{
                d: [
                  "M60,180 Q58,160 60,140 Q62,120 60,100 Q60,80 60,60 Q60,40 60,20 Q60,10 60,0",
                  "M60,180 Q62,160 60,140 Q58,120 60,100 Q60,80 60,60 Q60,40 60,20 Q60,10 60,0",
                  "M60,180 Q58,160 60,140 Q62,120 60,100 Q60,80 60,60 Q60,40 60,20 Q60,10 60,0"
                ]
              }}
              transition={{ duration: 3.5, repeat: Infinity }}
            />
          </svg>
        </motion.div>

        {/* Disney Genie emerging from lamp */}
        <motion.div 
          className="absolute -top-80 left-1/2 -translate-x-1/2"
          initial={{ y: 300, opacity: 0, scale: 0 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1.5, 
            delay: 1.5,
            type: "spring",
            bounce: 0.3
          }}
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, -2, 0, 2, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Classic Disney Genie */}
            <svg width="200" height="250" viewBox="0 0 200 280" className="drop-shadow-2xl">
              <defs>
                <linearGradient id="genieBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7DD3FC" />
                  <stop offset="20%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#22D3EE" />
                  <stop offset="80%" stopColor="#0EA5E9" />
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
                cx="100"
                cy="120"
                rx="80"
                ry="100"
                fill="url(#genieGlow)"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Wispy smoke tail (no legs!) */}
              <motion.g
                animate={{
                  scaleY: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {/* Main tail */}
                <motion.path
                  d="M100,180 Q95,210 100,240 Q100,260 100,280"
                  fill="url(#genieBlue)"
                  opacity="0.85"
                  animate={{
                    d: [
                      "M100,180 Q95,210 100,240 Q100,260 100,280",
                      "M100,180 Q105,210 100,240 Q100,260 100,280",
                      "M100,180 Q95,210 100,240 Q100,260 100,280"
                    ]
                  }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                />
                {/* Left wisp */}
                <motion.path
                  d="M85,190 Q75,220 80,250 Q85,265 88,280"
                  fill="url(#genieBlue)"
                  opacity="0.6"
                  animate={{
                    d: [
                      "M85,190 Q75,220 80,250 Q85,265 88,280",
                      "M85,190 Q70,220 75,250 Q85,265 88,280",
                      "M85,190 Q75,220 80,250 Q85,265 88,280"
                    ]
                  }}
                  transition={{ duration: 3.2, repeat: Infinity }}
                />
                {/* Right wisp */}
                <motion.path
                  d="M115,190 Q125,220 120,250 Q115,265 112,280"
                  fill="url(#genieBlue)"
                  opacity="0.6"
                  animate={{
                    d: [
                      "M115,190 Q125,220 120,250 Q115,265 112,280",
                      "M115,190 Q130,220 125,250 Q115,265 112,280",
                      "M115,190 Q125,220 120,250 Q115,265 112,280"
                    ]
                  }}
                  transition={{ duration: 3.2, repeat: Infinity }}
                />
                {/* Tail swirls */}
                <motion.path
                  d="M92,200 Q85,210 88,220"
                  stroke="url(#genieDark)"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.5"
                  strokeLinecap="round"
                  animate={{
                    d: [
                      "M92,200 Q85,210 88,220",
                      "M92,200 Q80,210 85,220",
                      "M92,200 Q85,210 88,220"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.g>

              {/* Big muscular torso */}
              <ellipse
                cx="100"
                cy="120"
                rx="50"
                ry="58"
                fill="url(#genieBlue)"
                stroke="#0369A1"
                strokeWidth="3"
              />
              
              {/* Chest definition */}
              <ellipse cx="100" cy="110" rx="35" ry="22" fill="url(#genieDark)" opacity="0.3"/>
              <path d="M100,110 L100,135" stroke="#0369A1" strokeWidth="3" opacity="0.4"/>
              <ellipse cx="85" cy="105" rx="12" ry="15" fill="url(#genieDark)" opacity="0.2"/>
              <ellipse cx="115" cy="105" rx="12" ry="15" fill="url(#genieDark)" opacity="0.2"/>

              {/* Red belt/sash */}
              <ellipse cx="100" cy="158" rx="48" ry="12" fill="#DC2626"/>
              <ellipse cx="100" cy="158" rx="45" ry="9" fill="#EF4444"/>
              <ellipse cx="100" cy="156" rx="42" ry="6" fill="#F87171" opacity="0.8"/>

              {/* Left arm - BIG and muscular */}
              <motion.g
                animate={{
                  rotate: [-10, -18, -10]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{ transformOrigin: '52px 85px' }}
              >
                {/* Upper arm */}
                <ellipse 
                  cx="52" 
                  cy="95" 
                  rx="18" 
                  ry="38" 
                  fill="url(#genieBlue)" 
                  stroke="#0369A1" 
                  strokeWidth="2.5" 
                  transform="rotate(-25 52 95)"
                />
                {/* Muscle definition */}
                <ellipse 
                  cx="50" 
                  cy="90" 
                  rx="10" 
                  ry="20" 
                  fill="url(#genieDark)" 
                  opacity="0.3"
                  transform="rotate(-25 50 90)"
                />
                {/* Forearm */}
                <ellipse 
                  cx="38" 
                  cy="130" 
                  rx="15" 
                  ry="32" 
                  fill="url(#genieBlue)" 
                  stroke="#0369A1" 
                  strokeWidth="2.5" 
                  transform="rotate(-15 38 130)"
                />
                {/* Hand */}
                <circle cx="32" cy="160" r="14" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="2.5"/>
                {/* Fingers */}
                <motion.g
                  animate={{ rotate: [0, 15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ transformOrigin: '32px 160px' }}
                >
                  <ellipse cx="28" cy="170" rx="4" ry="8" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5" transform="rotate(-20 28 170)"/>
                  <ellipse cx="32" cy="173" rx="4" ry="9" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5"/>
                  <ellipse cx="36" cy="170" rx="4" ry="8" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5" transform="rotate(20 36 170)"/>
                </motion.g>
                {/* Gold wrist band */}
                <ellipse cx="37" cy="143" rx="17" ry="8" fill="#FBBF24" stroke="#F59E0B" strokeWidth="2.5" transform="rotate(-15 37 143)"/>
                <ellipse cx="37" cy="143" rx="14" ry="5" fill="#FCD34D" opacity="0.8" transform="rotate(-15 37 143)"/>
                <ellipse cx="38" cy="141" rx="10" ry="3" fill="#FEF3C7" opacity="0.7" transform="rotate(-15 38 141)"/>
              </motion.g>

              {/* Right arm - BIG and muscular */}
              <motion.g
                animate={{
                  rotate: [10, 18, 10]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.3 }}
                style={{ transformOrigin: '148px 85px' }}
              >
                {/* Upper arm */}
                <ellipse 
                  cx="148" 
                  cy="95" 
                  rx="18" 
                  ry="38" 
                  fill="url(#genieBlue)" 
                  stroke="#0369A1" 
                  strokeWidth="2.5" 
                  transform="rotate(25 148 95)"
                />
                {/* Muscle definition */}
                <ellipse 
                  cx="150" 
                  cy="90" 
                  rx="10" 
                  ry="20" 
                  fill="url(#genieDark)" 
                  opacity="0.3"
                  transform="rotate(25 150 90)"
                />
                {/* Forearm */}
                <ellipse 
                  cx="162" 
                  cy="130" 
                  rx="15" 
                  ry="32" 
                  fill="url(#genieBlue)" 
                  stroke="#0369A1" 
                  strokeWidth="2.5" 
                  transform="rotate(15 162 130)"
                />
                {/* Hand */}
                <circle cx="168" cy="160" r="14" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="2.5"/>
                {/* Fingers */}
                <motion.g
                  animate={{ rotate: [0, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  style={{ transformOrigin: '168px 160px' }}
                >
                  <ellipse cx="164" cy="170" rx="4" ry="8" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5" transform="rotate(20 164 170)"/>
                  <ellipse cx="168" cy="173" rx="4" ry="9" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5"/>
                  <ellipse cx="172" cy="170" rx="4" ry="8" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="1.5" transform="rotate(-20 172 170)"/>
                </motion.g>
                {/* Gold wrist band */}
                <ellipse cx="163" cy="143" rx="17" ry="8" fill="#FBBF24" stroke="#F59E0B" strokeWidth="2.5" transform="rotate(15 163 143)"/>
                <ellipse cx="163" cy="143" rx="14" ry="5" fill="#FCD34D" opacity="0.8" transform="rotate(15 163 143)"/>
                <ellipse cx="162" cy="141" rx="10" ry="3" fill="#FEF3C7" opacity="0.7" transform="rotate(15 162 141)"/>
              </motion.g>

              {/* Neck */}
              <rect x="85" y="65" width="30" height="12" rx="3" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="2.5"/>

              {/* Head - big and round */}
              <circle cx="100" cy="50" r="35" fill="url(#genieBlue)" stroke="#0369A1" strokeWidth="3"/>

              {/* Face features */}
              {/* Big eyes with whites */}
              <motion.g
                animate={{
                  scaleY: [1, 0.1, 1]
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <ellipse cx="82" cy="46" rx="8" ry="10" fill="white"/>
                <ellipse cx="82" cy="48" rx="5" ry="7" fill="black"/>
                <circle cx="84" cy="46" r="2.5" fill="white"/>
                
                <ellipse cx="118" cy="46" rx="8" ry="10" fill="white"/>
                <ellipse cx="118" cy="48" rx="5" ry="7" fill="black"/>
                <circle cx="120" cy="46" r="2.5" fill="white"/>
              </motion.g>

              {/* Thick black eyebrows */}
              <path d="M68,32 Q82,27 96,32" stroke="black" strokeWidth="4" fill="none" strokeLinecap="round"/>
              <path d="M104,32 Q118,27 132,32" stroke="black" strokeWidth="4" fill="none" strokeLinecap="round"/>

              {/* Big friendly smile */}
              <motion.path
                d="M72,62 Q100,78 128,62"
                stroke="black"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                animate={{
                  d: [
                    "M72,62 Q100,78 128,62",
                    "M72,62 Q100,82 128,62",
                    "M72,62 Q100,78 128,62"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              {/* Teeth */}
              <motion.rect 
                x="94" 
                y="66" 
                width="12" 
                height="8" 
                fill="white" 
                rx="2"
                animate={{ y: [66, 68, 66] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* Small goatee */}
              <ellipse cx="100" cy="82" rx="5" ry="10" fill="black"/>
              <ellipse cx="100" cy="80" rx="3" ry="7" fill="#0c4a6e"/>

              {/* Little top knot on head */}
              <motion.g
                animate={{
                  rotate: [-8, 8, -8]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ transformOrigin: '100px 15px' }}
              >
                <path d="M100,15 Q97,8 100,0" stroke="#0369A1" strokeWidth="5" fill="none" strokeLinecap="round"/>
                <circle cx="100" cy="0" r="4" fill="#0369A1"/>
                <circle cx="100" cy="0" r="2" fill="#22D3EE"/>
              </motion.g>

              {/* Earring on right ear */}
              <motion.g
                animate={{
                  rotate: [0, 15, -15, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ transformOrigin: '135px 55px' }}
              >
                <circle cx="135" cy="55" r="5" fill="#FBBF24" stroke="#F59E0B" strokeWidth="2"/>
                <circle cx="135" cy="55" r="2.5" fill="#FCD34D"/>
              </motion.g>
            </svg>

            {/* Floating sparkles and stars around genie */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-3xl"
                style={{
                  top: `${10 + (i * 8)}%`,
                  left: `${i % 2 === 0 ? '-15%' : '110%'}`,
                }}
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180, 360],
                  y: [0, -20, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.25,
                }}
              >
                {i % 3 === 0 ? '✨' : i % 3 === 1 ? '⭐' : '💫'}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
