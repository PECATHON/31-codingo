import { motion } from 'motion/react';
import { ArrowLeft, User, Trophy, Star, Zap, Award, Target } from 'lucide-react';

interface ProfilePageProps {
  userName: string;
  onBack: () => void;
  onLogout: () => void;
}

export function ProfilePage({ userName, onBack, onLogout }: ProfilePageProps) {
  const stats = {
    quizzesCompleted: 12,
    totalScore: 89,
    bestStreak: 7,
    accuracy: 85,
    rank: 'Master',
    level: 15
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4" style={{ cursor: 'default' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer"
          >
            <ArrowLeft className="size-5" />
            Back to Home
          </motion.button>

          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <User className="size-20 text-amber-400" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
              My Profile
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 mb-6">{userName}</p>
            
            {/* Logout Button */}
            <motion.button
              onClick={onLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all shadow-lg cursor-pointer"
            >
              Logout
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Level Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <Star className="size-12 text-amber-400" />
              <div>
                <p className="text-purple-300 text-sm">Level</p>
                <p className="text-3xl text-amber-400">{stats.level}</p>
              </div>
            </div>
          </motion.div>

          {/* Rank Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <Award className="size-12 text-cyan-400" />
              <div>
                <p className="text-purple-300 text-sm">Rank</p>
                <p className="text-2xl text-cyan-400">{stats.rank}</p>
              </div>
            </div>
          </motion.div>

          {/* Quizzes Completed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <Trophy className="size-12 text-yellow-400" />
              <div>
                <p className="text-purple-300 text-sm">Quizzes</p>
                <p className="text-3xl text-yellow-400">{stats.quizzesCompleted}</p>
              </div>
            </div>
          </motion.div>

          {/* Total Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <Target className="size-12 text-green-400" />
              <div>
                <p className="text-purple-300 text-sm">Total Points</p>
                <p className="text-3xl text-green-400">{stats.totalScore}</p>
              </div>
            </div>
          </motion.div>

          {/* Accuracy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <Zap className="size-12 text-orange-400" />
              <div>
                <p className="text-purple-300 text-sm">Accuracy</p>
                <p className="text-3xl text-orange-400">{stats.accuracy}%</p>
              </div>
            </div>
          </motion.div>

          {/* Best Streak */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <Zap className="size-12 text-red-400" />
              <div>
                <p className="text-purple-300 text-sm">Best Streak</p>
                <p className="text-3xl text-red-400">{stats.bestStreak}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12"
        >
          <h2 className="text-3xl text-amber-200 mb-6 text-center">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['🏆', '⭐', '🔥', '💎', '👑', '🎯', '⚡', '🌟'].map((emoji, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-xl border-2 border-amber-400/30 text-center cursor-pointer"
              >
                <div className="text-5xl mb-2">{emoji}</div>
                <p className="text-purple-200 text-xs">Achievement {i + 1}</p>
              </motion.div>
            ))}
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
