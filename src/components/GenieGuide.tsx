import { motion } from 'motion/react';
import { Sparkles, Zap, Trophy, Compass } from 'lucide-react';
import genieImage from 'figma:asset/ebbf38da713734cb75c7b13e0f93986e5ef2852f.png';

export function GenieGuide() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
      
      {/* Floating magical circles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-20 h-20 border border-amber-400/20 rounded-full"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + (i % 2) * 70}%`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: 360,
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Genie Animation with Lamp */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 md:order-1"
          >
            <div className="relative flex flex-col items-center justify-end h-[400px]">
              {/* Rotating magical circles */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <svg width="350" height="350" viewBox="0 0 350 350" className="opacity-20">
                  <circle cx="175" cy="175" r="140" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="10 5" />
                  <circle cx="175" cy="175" r="100" fill="none" stroke="#38b2ac" strokeWidth="2" strokeDasharray="5 10" />
                </svg>
              </motion.div>

              {/* Counter-rotating circle */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <svg width="300" height="300" viewBox="0 0 300 300" className="opacity-20">
                  <circle cx="150" cy="150" r="120" fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="8 8" />
                </svg>
              </motion.div>

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-purple-400/20 rounded-full blur-3xl"
                animate={{ 
                  scale: [1, 1.2, 1], 
                  opacity: [0.3, 0.6, 0.3],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />

              {/* Disney Genie - coming out of lamp */}
              <motion.div
                className="absolute bottom-24 z-20"
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Disney Genie Image */}
                  <img 
                    src={genieImage} 
                    alt="Disney Genie" 
                    className="w-40 h-40"
                    style={{
                      mixBlendMode: 'screen',
                      filter: 'contrast(1.2) saturate(1.2)'
                    }}
                  />
                </motion.div>

                {/* Sparkles around genie */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-lg"
                    style={{
                      top: `${15 + (i * 12)}%`,
                      left: `${i % 2 === 0 ? '-10%' : '110%'}`,
                    }}
                    animate={{
                      scale: [0, 1.2, 0],
                      opacity: [0, 1, 0],
                      rotate: [0, 180, 360],
                      y: [0, -15, 0]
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

              {/* Small Magic Lamp at bottom */}
              <motion.div 
                className="absolute bottom-0 z-10"
                animate={{
                  rotate: [-2, 2, -2],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <svg width="120" height="90" viewBox="0 0 400 300" className="drop-shadow-2xl">
                  <defs>
                    <linearGradient id="goldGradientGuide" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFD700" />
                      <stop offset="50%" stopColor="#FFED4E" />
                      <stop offset="100%" stopColor="#DAA520" />
                    </linearGradient>
                    <filter id="glowGuide">
                      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Lamp base */}
                  <ellipse cx="200" cy="220" rx="70" ry="25" fill="#B8860B" opacity="0.6"/>
                  <path d="M 150 220 Q 150 235 200 235 Q 250 235 250 220" fill="url(#goldGradientGuide)" stroke="#B8860B" strokeWidth="2"/>

                  {/* Main body */}
                  <ellipse cx="200" cy="180" rx="65" ry="50" fill="url(#goldGradientGuide)" stroke="#DAA520" strokeWidth="3" filter="url(#glowGuide)"/>
                  <ellipse cx="200" cy="180" rx="60" ry="7" fill="#B8860B" opacity="0.6"/>

                  {/* Top neck */}
                  <path d="M 185 140 Q 185 125 200 125 Q 215 125 215 140" fill="url(#goldGradientGuide)" stroke="#DAA520" strokeWidth="2"/>

                  {/* Spout opening */}
                  <ellipse cx="200" cy="125" rx="15" ry="6" fill="#4A3C1C" stroke="#8B6914" strokeWidth="2"/>

                  {/* Spout */}
                  <path d="M 135 160 Q 115 150 105 140" fill="none" stroke="url(#goldGradientGuide)" strokeWidth="10" strokeLinecap="round"/>
                  
                  {/* Handle */}
                  <path d="M 265 160 Q 285 155 290 170 Q 285 185 265 180" fill="none" stroke="url(#goldGradientGuide)" strokeWidth="8" strokeLinecap="round"/>

                  {/* Lid */}
                  <ellipse cx="200" cy="125" rx="20" ry="8" fill="url(#goldGradientGuide)" stroke="#DAA520" strokeWidth="2"/>
                  <circle cx="200" cy="115" r="6" fill="url(#goldGradientGuide)" stroke="#DAA520" strokeWidth="2"/>

                  {/* Shine */}
                  <ellipse cx="175" cy="170" rx="20" ry="28" fill="white" opacity="0.4"/>
                </svg>

                {/* Glow around lamp */}
                <motion.div
                  className="absolute inset-0 bg-amber-400 blur-xl opacity-40 rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              {/* Magical smoke connecting lamp to genie */}
              <motion.div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-5">
                <svg width="100" height="120" viewBox="0 0 100 120" className="overflow-visible">
                  <defs>
                    <linearGradient id="smokeGradientGuide" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.2"/>
                      <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.5"/>
                      <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.8"/>
                    </linearGradient>
                  </defs>
                  
                  <motion.path
                    d="M50,120 Q48,90 50,60 Q50,30 50,0"
                    fill="none"
                    stroke="url(#smokeGradientGuide)"
                    strokeWidth="25"
                    strokeLinecap="round"
                    filter="blur(6px)"
                    opacity="0.5"
                    animate={{
                      d: [
                        "M50,120 Q48,90 50,60 Q50,30 50,0",
                        "M50,120 Q52,90 50,60 Q50,30 50,0",
                        "M50,120 Q48,90 50,60 Q50,30 50,0"
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Content - reduced sizes */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-1 md:order-2"
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <div className="px-5 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-cyan-400/30">
                <span className="text-cyan-300 tracking-wider text-sm">✨ YOUR MAGICAL COMPANION</span>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
                Your Magical
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                Guide Awaits
              </span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-purple-100 leading-relaxed"
            >
              Let the Genie be your companion through this enchanted journey. 
              He'll guide you through mysteries, celebrate your victories, 
              and make every moment truly magical.
            </motion.p>

            {/* Feature List */}
            <div className="space-y-3 pt-2">
              {[
                { icon: Sparkles, title: 'Magical Hints', description: 'Get mystical guidance when you need it most', color: 'from-amber-400 to-amber-600' },
                { icon: Compass, title: 'Smart Navigation', description: 'Never get lost in your adventure', color: 'from-cyan-400 to-cyan-600' },
                { icon: Trophy, title: 'Track Progress', description: 'Watch your journey unfold with rewards', color: 'from-purple-400 to-purple-600' },
                { icon: Zap, title: 'Interactive Fun', description: 'Engage with stories in magical ways', color: 'from-pink-400 to-pink-600' },
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="group relative"
                  >
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-purple-900/40 to-purple-900/20 border border-amber-400/20 backdrop-blur-sm hover:border-amber-400/40 transition-all cursor-pointer overflow-hidden">
                      {/* Hover glow */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-amber-400/10 opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      
                      <motion.div
                        className={`relative p-3 rounded-lg bg-gradient-to-br ${feature.color} shadow-lg`}
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="size-5 text-white" />
                      </motion.div>
                      
                      <div className="flex-1 relative z-10">
                        <h3 className="text-lg text-amber-100 mb-1 group-hover:text-amber-200 transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-purple-200 leading-relaxed">{feature.description}</p>
                      </div>

                      {/* Sparkle decoration */}
                      <motion.div
                        className="absolute top-3 right-3 w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        style={{ boxShadow: '0 0 10px rgba(251, 191, 36, 0.8)' }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(251, 191, 36, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full text-purple-900 text-lg shadow-xl shadow-amber-500/50 hover:from-amber-600 hover:to-amber-700 transition-all flex items-center gap-3"
            >
              <Sparkles className="size-5" />
              Start Your Adventure
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}