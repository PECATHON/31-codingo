import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowLeft, Book, Trophy, Users, Target, Zap, Brain, Sparkles, Star } from 'lucide-react';

interface QuizLandingPageProps {
  userName: string;
  onBack: () => void;
  onStartQuiz: (theme: string, difficulty: string, mode: string, questionCount: number) => void;
}

const themes = [
  {
    id: 'aladdin',
    title: 'Aladdin & The Magic Lamp',
    icon: '🪔',
    description: 'Test your knowledge about the poor boy who found a magical lamp',
    color: 'from-amber-500 via-orange-500 to-amber-600',
    glow: 'shadow-amber-500/50'
  },
  {
    id: 'sinbad',
    title: 'Sinbad the Sailor',
    icon: '⚓',
    description: 'Journey through seven voyages of adventure across mysterious seas',
    color: 'from-teal-500 via-cyan-500 to-teal-600',
    glow: 'shadow-cyan-500/50'
  },
  {
    id: 'alibaba',
    title: 'Ali Baba & Forty Thieves',
    icon: '🗝️',
    description: 'Unlock the secrets of the cave with "Open Sesame"',
    color: 'from-yellow-500 via-amber-500 to-yellow-600',
    glow: 'shadow-yellow-500/50'
  },
  {
    id: 'scheherazade',
    title: 'Scheherazade\'s Tales',
    icon: '👑',
    description: 'Explore the wisdom of the queen who told 1001 stories',
    color: 'from-lime-500 via-green-500 to-lime-600',
    glow: 'shadow-lime-500/50'
  },
  {
    id: 'magic-carpet',
    title: 'The Magic Carpet',
    icon: '🧞',
    description: 'Soar through mystical adventures on a flying carpet',
    color: 'from-emerald-500 via-teal-500 to-emerald-600',
    glow: 'shadow-emerald-500/50'
  },
  {
    id: 'general',
    title: 'Arabian Nights Mix',
    icon: '✨',
    description: 'A mixed collection of questions from all the tales',
    color: 'from-orange-500 via-amber-500 to-orange-600',
    glow: 'shadow-orange-500/50'
  },
];

const difficulties = [
  { 
    id: 'easy', 
    label: 'Easy Breeze', 
    icon: '🌙', 
    color: 'from-emerald-500 via-green-500 to-emerald-600',
    glow: 'shadow-emerald-500/50',
    description: 'Perfect for beginners'
  },
  { 
    id: 'medium', 
    label: 'Desert Challenge', 
    icon: '⭐', 
    color: 'from-amber-500 via-yellow-500 to-amber-600',
    glow: 'shadow-yellow-500/50',
    description: 'For experienced explorers'
  },
  { 
    id: 'hard', 
    label: 'Genie\'s Trial', 
    icon: '🔥', 
    color: 'from-red-500 via-orange-500 to-red-600',
    glow: 'shadow-red-500/50',
    description: 'Only for true masters'
  },
];

const gameModes = [
  {
    id: 'solo',
    title: 'Solo Quest',
    icon: Target,
    description: 'Challenge yourself at your own pace',
    color: 'from-blue-500 via-cyan-500 to-blue-600',
    glow: 'shadow-cyan-500/50'
  },
  {
    id: 'online',
    title: 'Duel Mode',
    icon: Users,
    description: 'Compete with a friend online in real-time',
    color: 'from-purple-500 via-pink-500 to-purple-600',
    glow: 'shadow-pink-500/50'
  },
  {
    id: 'practice',
    title: 'Practice Mode',
    icon: Brain,
    description: 'Learn without time pressure',
    color: 'from-emerald-500 via-teal-500 to-emerald-600',
    glow: 'shadow-emerald-500/50'
  },
  {
    id: 'rush',
    title: 'Rush Mode',
    icon: Zap,
    description: 'Race against the clock - 30s per question!',
    color: 'from-orange-500 via-red-500 to-orange-600',
    glow: 'shadow-orange-500/50'
  },
];

const questionCounts = [5, 10, 15, 20];

export function QuizLandingPage({ userName, onBack, onStartQuiz }: QuizLandingPageProps) {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [selectedQuestionCount, setSelectedQuestionCount] = useState<number>(10);
  const [step, setStep] = useState<'theme' | 'difficulty' | 'mode' | 'questions'>('theme');

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    setStep('difficulty');
  };

  const handleDifficultySelect = (difficultyId: string) => {
    setSelectedDifficulty(difficultyId);
    setStep('mode');
  };

  const handleModeSelect = (modeId: string) => {
    setSelectedMode(modeId);
    
    // If practice or duel mode, skip question count selection
    if (modeId === 'practice' || modeId === 'online') {
      if (modeId === 'practice') {
        // For practice mode, use a large number to indicate unlimited
        onStartQuiz(selectedTheme!, selectedDifficulty!, modeId, 999);
      } else {
        // For duel mode, it will handle question count in room creation
        onStartQuiz(selectedTheme!, selectedDifficulty!, modeId, 10);
      }
    } else {
      setStep('questions');
    }
  };

  const handleQuestionCountSelect = (count: number) => {
    setSelectedQuestionCount(count);
    if (selectedTheme && selectedDifficulty && selectedMode) {
      onStartQuiz(selectedTheme, selectedDifficulty, selectedMode, count);
    }
  };

  const handleBack = () => {
    if (step === 'questions') {
      setStep('mode');
      setSelectedQuestionCount(10);
    } else if (step === 'mode') {
      setStep('difficulty');
      setSelectedMode(null);
    } else if (step === 'difficulty') {
      setStep('theme');
      setSelectedDifficulty(null);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-hidden" style={{ cursor: 'default' }}>
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, -200],
              opacity: [0, 0.3, 0],
              rotate: [0, 180, 360],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)]}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            onClick={handleBack}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 border-2 border-amber-400/50 rounded-full text-white hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg shadow-purple-500/50 cursor-pointer"
          >
            <ArrowLeft className="size-5" />
            Back
          </motion.button>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* STEP 1: Select Theme */}
          {step === 'theme' && (
            <motion.div
              key="theme"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {/* Title with floating stars */}
              <div className="text-center mb-16 relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-10 left-1/4 text-4xl"
                >
                  ⭐
                </motion.div>
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-10 right-1/4 text-4xl"
                >
                  ✨
                </motion.div>
                
                <motion.h1 
                  className="text-5xl md:text-7xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 bg-clip-text text-transparent mb-4"
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  Choose Your Tale
                </motion.h1>
                <p className="text-2xl text-purple-200">
                  Welcome, <span className="text-amber-400">{userName}</span>! Select a story theme
                </p>
              </div>

              {/* Theme Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {themes.map((theme, index) => (
                  <motion.div
                    key={theme.id}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -10,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleThemeSelect(theme.id)}
                    className="relative cursor-pointer group"
                  >
                    {/* Glow effect */}
                    <div className={`absolute -inset-1 bg-gradient-to-r ${theme.color} rounded-3xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-500`} />
                    
                    {/* Card */}
                    <div className={`relative bg-gradient-to-br ${theme.color} rounded-3xl border-4 border-amber-400/30 p-8 shadow-2xl ${theme.glow} shadow-xl overflow-hidden`}>
                      {/* Animated shine effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{
                          x: ['-100%', '200%'],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                      />

                      {/* Content */}
                      <div className="relative z-10">
                        <motion.div
                          className="text-7xl mb-4 text-center"
                          animate={{
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.15, 1],
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          {theme.icon}
                        </motion.div>
                        
                        <h3 className="text-2xl text-white text-center mb-3">
                          {theme.title}
                        </h3>
                        
                        <p className="text-white/90 text-center leading-relaxed">
                          {theme.description}
                        </p>
                      </div>

                      {/* Floating particles */}
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-xl opacity-50"
                          style={{
                            top: `${15 + (i % 3) * 30}%`,
                            left: i < 3 ? '10%' : '85%',
                          }}
                          animate={{
                            y: [-10, 10, -10],
                            opacity: [0.3, 0.7, 0.3],
                            rotate: [0, 180, 360],
                          }}
                          transition={{
                            duration: 2 + i * 0.5,
                            repeat: Infinity,
                            delay: i * 0.3,
                          }}
                        >
                          ✨
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 2: Select Difficulty */}
          {step === 'difficulty' && (
            <motion.div
              key="difficulty"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {/* Title */}
              <div className="text-center mb-16 relative">
                <motion.div
                  className="absolute -top-16 left-1/2 -translate-x-1/2"
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Book className="size-24 text-amber-400" />
                </motion.div>

                <motion.h1 
                  className="text-5xl md:text-7xl bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent mb-4 mt-16"
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  Choose Your Challenge
                </motion.h1>
                <p className="text-2xl text-purple-200">
                  How difficult should your quest be?
                </p>
              </div>

              {/* Difficulty Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {difficulties.map((difficulty, index) => (
                  <motion.div
                    key={difficulty.id}
                    initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ delay: index * 0.15, type: "spring" }}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -20,
                      rotateY: 5,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDifficultySelect(difficulty.id)}
                    className="relative cursor-pointer group"
                    style={{ perspective: '1000px' }}
                  >
                    {/* Outer glow */}
                    <motion.div
                      className={`absolute -inset-2 bg-gradient-to-r ${difficulty.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-75`}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />

                    {/* Card */}
                    <div className={`relative bg-gradient-to-br ${difficulty.color} rounded-3xl border-4 border-amber-400/40 p-12 shadow-2xl ${difficulty.glow} shadow-xl overflow-hidden`}>
                      {/* Animated background pattern */}
                      <motion.div
                        className="absolute inset-0"
                        animate={{
                          background: [
                            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                            'radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                          ]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                      />

                      {/* Content */}
                      <div className="relative z-10 text-center">
                        <motion.div
                          className="text-8xl mb-6"
                          animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 360],
                          }}
                          transition={{ duration: 4, repeat: Infinity }}
                        >
                          {difficulty.icon}
                        </motion.div>
                        
                        <h3 className="text-3xl text-white mb-3">
                          {difficulty.label}
                        </h3>
                        
                        <p className="text-white/90 text-lg">
                          {difficulty.description}
                        </p>
                      </div>

                      {/* Corner sparkles */}
                      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner, i) => (
                        <motion.div
                          key={corner}
                          className={`absolute text-2xl ${
                            corner.includes('top') ? 'top-4' : 'bottom-4'
                          } ${
                            corner.includes('left') ? 'left-4' : 'right-4'
                          }`}
                          animate={{
                            scale: [0, 1.5, 0],
                            rotate: [0, 180, 360],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.5,
                          }}
                        >
                          ⭐
                        </motion.div>
                      ))}

                      {/* Orbiting stars */}
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute top-1/2 left-1/2 text-xl"
                          animate={{
                            rotate: 360,
                          }}
                          transition={{
                            duration: 3 + i,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          style={{
                            transformOrigin: `${50 + i * 20}px 0px`,
                          }}
                        >
                          💫
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 3: Select Mode */}
          {step === 'mode' && (
            <motion.div
              key="mode"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="text-center mb-16">
                <motion.h1 
                  className="text-5xl md:text-7xl bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent mb-4"
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  Select Game Mode
                </motion.h1>
                <p className="text-2xl text-purple-200">How would you like to play?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {gameModes.map((mode, index) => {
                  const IconComponent = mode.icon;
                  return (
                    <motion.div
                      key={mode.id}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -10 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleModeSelect(mode.id)}
                      className="relative cursor-pointer group"
                    >
                      <div className={`absolute -inset-1 bg-gradient-to-r ${mode.color} rounded-3xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-500`} />
                      
                      <div className={`relative bg-gradient-to-br ${mode.color} rounded-3xl border-4 border-amber-400/30 p-10 shadow-2xl ${mode.glow} shadow-xl overflow-hidden`}>
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                        />

                        <div className="relative z-10">
                          <motion.div
                            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                          >
                            <IconComponent className="size-20 text-white mb-4" />
                          </motion.div>
                          
                          <h3 className="text-3xl text-white mb-3">{mode.title}</h3>
                          <p className="text-white/90 text-lg">{mode.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: Select Question Count */}
          {step === 'questions' && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="text-center mb-16">
                <motion.h1 
                  className="text-5xl md:text-7xl bg-gradient-to-r from-amber-300 via-orange-300 to-amber-300 bg-clip-text text-transparent mb-4"
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  How Many Questions?
                </motion.h1>
                <p className="text-2xl text-purple-200">Choose the length of your adventure</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {questionCounts.map((count, index) => (
                  <motion.div
                    key={count}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleQuestionCountSelect(count)}
                    className="relative cursor-pointer group"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity" />
                    
                    <div className="relative bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl border-4 border-amber-400/40 p-12 shadow-2xl shadow-purple-500/50 text-center">
                      <motion.div
                        className="text-6xl text-white mb-2"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      >
                        {count}
                      </motion.div>
                      <p className="text-white/90 text-lg">Questions</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}