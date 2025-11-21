import { motion } from 'motion/react';
import { Lock, Star, Trophy, Crown, Zap } from 'lucide-react';

interface LevelMapProps {
  currentLevel: number;
  onBack: () => void;
}

const levels = Array.from({ length: 50 }, (_, i) => ({
  level: i + 1,
  name: `Level ${i + 1}`,
  requiredXP: i * 100 + 100,
  unlocked: i < 15, // First 15 levels unlocked for demo
}));

export function LevelMap({ currentLevel, onBack }: LevelMapProps) {
  const getLevelIcon = (level: number) => {
    if (level <= 10) return '🌙';
    if (level <= 20) return '⭐';
    if (level <= 30) return '💎';
    if (level <= 40) return '👑';
    return '🔥';
  };

  const getLevelColor = (level: number, unlocked: boolean) => {
    if (!unlocked) return 'from-gray-700 to-gray-800';
    if (level <= 10) return 'from-blue-600 to-cyan-600';
    if (level <= 20) return 'from-purple-600 to-pink-600';
    if (level <= 30) return 'from-amber-600 to-orange-600';
    if (level <= 40) return 'from-red-600 to-rose-600';
    return 'from-yellow-500 to-amber-500';
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4" style={{ cursor: 'default' }}>
      <div className="max-w-7xl mx-auto">
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer"
        >
          Back
        </motion.button>

        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Trophy className="size-16 text-amber-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
            Your Journey
          </h1>
          <p className="text-xl text-purple-200">Level {currentLevel} of 50</p>
        </div>

        {/* Level Path */}
        <div className="relative">
          {/* Winding path SVG background */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <motion.path
              d="M 100 50 Q 300 100 500 50 T 900 50 Q 1100 100 1300 50"
              stroke="rgba(251, 191, 36, 0.2)"
              strokeWidth="4"
              fill="none"
              strokeDasharray="10 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
          </svg>

          {/* Level Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 relative z-10">
            {levels.map((level, index) => {
              const isUnlocked = level.unlocked;
              const isCurrent = level.level === currentLevel;
              const isCompleted = level.level < currentLevel;

              return (
                <motion.div
                  key={level.level}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  whileHover={isUnlocked ? { scale: 1.1, y: -10 } : {}}
                  className={`relative ${isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                >
                  <div
                    className={`relative bg-gradient-to-br ${getLevelColor(
                      level.level,
                      isUnlocked
                    )} p-6 rounded-2xl border-2 ${
                      isCurrent
                        ? 'border-amber-400 ring-4 ring-amber-400/50'
                        : isUnlocked
                        ? 'border-white/30'
                        : 'border-gray-600'
                    } shadow-xl transition-all`}
                  >
                    {/* Level number */}
                    <div className="text-center">
                      <div className="text-5xl mb-2">{getLevelIcon(level.level)}</div>
                      <div className="text-2xl text-white mb-1">{level.level}</div>
                      
                      {/* Status */}
                      {!isUnlocked && (
                        <Lock className="size-6 text-gray-400 mx-auto" />
                      )}
                      {isCompleted && (
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Star className="size-6 text-yellow-300 mx-auto fill-yellow-300" />
                        </motion.div>
                      )}
                      {isCurrent && (
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                          <Zap className="size-6 text-white mx-auto" />
                        </motion.div>
                      )}
                    </div>

                    {/* Required XP */}
                    <div className="text-xs text-white/70 text-center mt-2">
                      {level.requiredXP} XP
                    </div>

                    {/* Glow effect for current level */}
                    {isCurrent && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl bg-amber-400 opacity-30 blur-xl"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>

                  {/* Connector line to next level */}
                  {index < levels.length - 1 && index % 5 !== 4 && (
                    <div className="absolute top-1/2 -right-3 w-6 h-0.5 bg-amber-400/30 hidden lg:block" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-8 rounded-2xl border-2 border-amber-400/50"
        >
          <h3 className="text-2xl text-amber-200 mb-6 text-center">Level Tiers</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-4xl mb-2">🌙</div>
              <div className="text-white">Beginner</div>
              <div className="text-purple-300 text-sm">Levels 1-10</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">⭐</div>
              <div className="text-white">Apprentice</div>
              <div className="text-purple-300 text-sm">Levels 11-20</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💎</div>
              <div className="text-white">Expert</div>
              <div className="text-purple-300 text-sm">Levels 21-30</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">👑</div>
              <div className="text-white">Master</div>
              <div className="text-purple-300 text-sm">Levels 31-40</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🔥</div>
              <div className="text-white">Legend</div>
              <div className="text-purple-300 text-sm">Levels 41-50</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-1 h-1 bg-amber-300 rounded-full pointer-events-none"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
