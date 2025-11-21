import { motion } from 'motion/react';
import { Award, Lock } from 'lucide-react';

export interface BadgesSystemProps {
  userName: string;        // ⬅ ADD THIS
  currentLevel: number;
  onBack: () => void;
  unlockedBadges?: string[];
}


const allBadges = [
  {
    id: 'first-quiz',
    name: 'First Steps',
    description: 'Complete your first quiz',
    icon: '🌟',
    rarity: 'common',
    unlocked: true,
  },
  {
    id: 'perfect-score',
    name: 'Perfectionist',
    description: 'Get 100% on any quiz',
    icon: '💯',
    rarity: 'rare',
    unlocked: true,
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Complete Rush mode with 20s+ remaining',
    icon: '⚡',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'knowledge-master',
    name: 'Knowledge Master',
    description: 'Reach Level 25',
    icon: '🎓',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'tale-collector',
    name: 'Tale Collector',
    description: 'Complete all 6 themes',
    icon: '📚',
    rarity: 'rare',
    unlocked: true,
  },
  {
    id: 'streak-champion',
    name: 'Streak Champion',
    description: 'Get 10 correct answers in a row',
    icon: '🔥',
    rarity: 'rare',
    unlocked: false,
  },
  {
    id: 'aladdin-expert',
    name: 'Aladdin Expert',
    description: 'Master all Aladdin questions',
    icon: '🪔',
    rarity: 'epic',
    unlocked: true,
  },
  {
    id: 'sinbad-sailor',
    name: 'Sinbad Sailor',
    description: 'Master all Sinbad questions',
    icon: '⚓',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'treasure-hunter',
    name: 'Treasure Hunter',
    description: 'Master all Ali Baba questions',
    icon: '🗝️',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'storyteller',
    name: 'Master Storyteller',
    description: 'Master all Scheherazade questions',
    icon: '👑',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'carpet-rider',
    name: 'Carpet Rider',
    description: 'Master all Magic Carpet questions',
    icon: '🧞',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'duel-master',
    name: 'Duel Master',
    description: 'Win 10 Duel mode games',
    icon: '⚔️',
    rarity: 'legendary',
    unlocked: false,
  },
  {
    id: 'practice-makes-perfect',
    name: 'Practice Makes Perfect',
    description: 'Complete 20 Practice mode quizzes',
    icon: '🧠',
    rarity: 'common',
    unlocked: true,
  },
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Play between 12 AM - 4 AM',
    icon: '🦉',
    rarity: 'rare',
    unlocked: false,
  },
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Play between 5 AM - 7 AM',
    icon: '🌅',
    rarity: 'rare',
    unlocked: false,
  },
  {
    id: 'legendary-master',
    name: 'Legendary Master',
    description: 'Reach Level 50',
    icon: '🏆',
    rarity: 'legendary',
    unlocked: false,
  },
  {
    id: 'quiz-addict',
    name: 'Quiz Addict',
    description: 'Play 100 quizzes',
    icon: '🎮',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'accuracy-ace',
    name: 'Accuracy Ace',
    description: 'Maintain 95%+ accuracy over 20 games',
    icon: '🎯',
    rarity: 'legendary',
    unlocked: false,
  },
  {
    id: 'comeback-king',
    name: 'Comeback King',
    description: 'Win after being behind in Duel mode',
    icon: '👑',
    rarity: 'epic',
    unlocked: false,
  },
  {
    id: 'genie-friend',
    name: 'Genie\'s Friend',
    description: 'Use the hint feature 50 times',
    icon: '🧞‍♂️',
    rarity: 'common',
    unlocked: true,
  },
];

export function BadgesSystem({ onBack, unlockedBadges }: BadgesSystemProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'from-gray-600 to-gray-700';
      case 'rare':
        return 'from-blue-600 to-cyan-600';
      case 'epic':
        return 'from-purple-600 to-pink-600';
      case 'legendary':
        return 'from-yellow-500 to-amber-600';
      default:
        return 'from-gray-600 to-gray-700';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'border-gray-400';
      case 'rare':
        return 'border-blue-400';
      case 'epic':
        return 'border-purple-400';
      case 'legendary':
        return 'border-yellow-400';
      default:
        return 'border-gray-400';
    }
  };

  const unlockedCount = allBadges.filter((b) => b.unlocked).length;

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

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Award className="size-20 text-amber-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
            Badge Collection
          </h1>
          <p className="text-xl text-purple-200">
            {unlockedCount} of {allBadges.length} badges unlocked
          </p>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto mt-6">
            <div className="h-4 bg-purple-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 to-amber-600"
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / allBadges.length) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-gray-400 rounded-full" />
            <span className="text-white text-sm">Common</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-blue-400 rounded-full" />
            <span className="text-white text-sm">Rare</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-700 px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-purple-400 rounded-full" />
            <span className="text-white text-sm">Epic</span>
          </div>
          <div className="flex items-center gap-2 bg-yellow-700 px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-yellow-400 rounded-full" />
            <span className="text-white text-sm">Legendary</span>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {allBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              whileHover={badge.unlocked ? { scale: 1.1, y: -10 } : {}}
              className={`relative ${
                badge.unlocked ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              <div
                className={`relative bg-gradient-to-br ${getRarityColor(
                  badge.rarity
                )} p-6 rounded-2xl border-2 ${getRarityBorder(badge.rarity)} shadow-xl ${
                  !badge.unlocked ? 'opacity-40 grayscale' : ''
                }`}
              >
                {/* Lock overlay */}
                {!badge.unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Lock className="size-12 text-gray-400" />
                  </div>
                )}

                {/* Badge content */}
                <div className="text-center">
                  <div className="text-6xl mb-3">{badge.icon}</div>
                  <h3 className="text-white mb-2">{badge.name}</h3>
                  <p className="text-white/70 text-xs">{badge.description}</p>
                </div>

                {/* Glow effect for unlocked badges */}
                {badge.unlocked && (
                  <motion.div
                    className={`absolute inset-0 rounded-2xl opacity-30 blur-xl ${
                      badge.rarity === 'legendary' ? 'bg-yellow-400' :
                      badge.rarity === 'epic' ? 'bg-purple-400' :
                      badge.rarity === 'rare' ? 'bg-blue-400' :
                      'bg-gray-400'
                    }`}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}

                {/* Sparkles for legendary badges */}
                {badge.unlocked && badge.rarity === 'legendary' && (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                        style={{
                          top: `${20 + Math.random() * 60}%`,
                          left: `${20 + Math.random() * 60}%`,
                        }}
                        animate={{
                          scale: [0, 1.5, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.4,
                        }}
                      />
                    ))}
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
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
