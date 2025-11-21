import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Users, Trophy, Sparkles, Globe, Heart, Target } from 'lucide-react';

interface AboutUsPageProps {
  onBack: () => void;
}

export function AboutUsPage({ onBack }: AboutUsPageProps) {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative" style={{ cursor: 'default' }}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-10"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, -200, -300],
              opacity: [0, 0.2, 0.1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {['🪔', '⭐', '📖', '🌙', '✨'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer"
        >
          <ArrowLeft className="size-5" />
          Back
        </motion.button>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <BookOpen className="size-20 text-amber-400" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-6">
            About Arabian Nights Quiz
          </h1>
          
          <p className="text-2xl text-purple-200 max-w-3xl mx-auto leading-relaxed">
            Where ancient tales meet modern learning in a magical adventure
          </p>
        </motion.div>

        {/* Mission Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-900/90 to-indigo-900/90 backdrop-blur-xl rounded-3xl border-4 border-amber-400/30 p-8 md:p-12 mb-8 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Target className="size-12 text-amber-400" />
            </motion.div>
            <h2 className="text-4xl text-amber-400">Our Mission</h2>
          </div>
          
          <p className="text-xl text-purple-100 leading-relaxed mb-4">
            Arabian Nights Quiz Adventures brings the enchanting stories of <span className="text-amber-300">One Thousand and One Nights</span> to life through interactive learning. We believe that education should be as captivating as the tales of Scheherazade herself!
          </p>
          
          <p className="text-xl text-purple-100 leading-relaxed">
            Our platform combines <span className="text-cyan-300">gamification</span>, <span className="text-pink-300">storytelling</span>, and <span className="text-green-300">cultural heritage</span> to create an unforgettable learning experience for all ages.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[
            {
              icon: BookOpen,
              color: 'from-blue-600 to-cyan-600',
              title: 'Rich Stories',
              description: 'Explore complete tales from Arabian Nights with beautiful animations and character narrations.',
            },
            {
              icon: Trophy,
              color: 'from-amber-600 to-orange-600',
              title: 'Gamification',
              description: '50 levels, badges, leaderboards, and multiple game modes keep you engaged and motivated.',
            },
            {
              icon: Users,
              color: 'from-purple-600 to-pink-600',
              title: 'Multiplayer Fun',
              description: 'Challenge friends in Duel Mode or compete globally on leaderboards.',
            },
            {
              icon: Globe,
              color: 'from-emerald-600 to-teal-600',
              title: 'Multi-Language',
              description: 'Available in English and 10 Indian languages, making it accessible to everyone.',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`relative bg-gradient-to-br ${feature.color} rounded-2xl border-2 border-amber-400/30 p-8 shadow-xl overflow-hidden group`}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-white/0 group-hover:bg-white/10"
                animate={{
                  background: [
                    'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    'radial-gradient(circle at 100% 100%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <div className="relative z-10">
                <feature.icon className="size-12 text-white mb-4" />
                <h3 className="text-2xl text-white mb-3">{feature.title}</h3>
                <p className="text-white/90 leading-relaxed">{feature.description}</p>
              </div>

              {/* Sparkles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-xl"
                  style={{
                    top: `${20 + i * 25}%`,
                    right: `${10 + i * 5}%`,
                  }}
                  animate={{
                    y: [-5, 5, -5],
                    opacity: [0.3, 0.7, 0.3],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 2 + i,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  ✨
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* What We Offer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-br from-indigo-900/90 to-purple-900/90 backdrop-blur-xl rounded-3xl border-4 border-amber-400/30 p-8 md:p-12 mb-8 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="size-12 text-amber-400" />
            </motion.div>
            <h2 className="text-4xl text-amber-400">What We Offer</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '🎮 4 Quiz Modes: Solo Quest, Rush Mode, Practice, and Duel',
              '📚 6 Story Themes: Aladdin, Sinbad, Ali Baba, Scheherazade & More',
              '⭐ 50 Progression Levels with Visual Journey Map',
              '🏆 30+ Collectible Badges and Achievements',
              '👥 Global and Friend Leaderboards',
              '📊 Detailed Game History and Statistics',
              '🎭 Character-Narrated Explanations',
              '🌍 Support for 11 Languages',
              '⏱️ Timed Challenges with Rush Mode (30s per question)',
              '🎯 Difficulty Levels: Easy, Medium, Hard',
              '✨ Beautiful Animations and Visual Effects',
              '💫 Responsive Design for All Devices',
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.05 }}
                className="flex items-start gap-3 text-purple-100 text-lg"
              >
                <span className="text-2xl flex-shrink-0">{item.split(' ')[0]}</span>
                <span>{item.split(' ').slice(1).join(' ')}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-br from-pink-900/90 to-rose-900/90 backdrop-blur-xl rounded-3xl border-4 border-amber-400/30 p-8 md:p-12 shadow-2xl text-center"
        >
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Heart className="size-16 text-amber-400" />
          </motion.div>

          <h2 className="text-4xl text-amber-400 mb-6">Built with Love</h2>
          
          <p className="text-xl text-white leading-relaxed mb-4">
            This platform was crafted to preserve and celebrate the timeless wisdom of Arabian Nights while making learning fun, interactive, and accessible to everyone around the world.
          </p>

          <p className="text-2xl text-amber-300">
            Join us on this magical journey through the desert of knowledge! 🌙✨
          </p>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="mt-12 flex justify-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          {['🪔', '📖', '🌟', '🧞', '👑'].map((emoji, index) => (
            <motion.div
              key={index}
              className="text-5xl"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2 + index * 0.3,
                repeat: Infinity,
                delay: index * 0.2,
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
