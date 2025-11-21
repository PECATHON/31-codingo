import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { FlashCards } from './components/FlashCards';
import { BannerCarousel } from './components/BannerCarousel';
import { GenieGuide } from './components/GenieGuide';
import { Footer } from './components/Footer';
import { ParallaxBackground } from './components/ParallaxBackground';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { EnhancedProfilePage } from './components/EnhancedProfilePage';
import { QuizLandingPage } from './components/QuizLandingPage';
import { QuizPage } from './components/QuizPage';
import { StoriesPage } from './components/StoriesPage';
import { AnimatedStoriesPage } from './components/AnimatedStoriesPage';
import { AboutUsPage } from './components/AboutUsPage';
import { Leaderboard } from './components/Leaderboard';
import { GameHistory } from './components/GameHistory';
import { BadgesSystem } from './components/BadgesSystem';
import { LevelMap } from './components/LevelMap';
import { DuelRoom } from './components/DuelRoom';
import { LanguageProvider } from './contexts/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

type Page = 'home' | 'login' | 'signup' | 'profile' | 'quizLanding' | 'quiz' | 'stories' | 'about' |
            'leaderboard' | 'gameHistory' | 'badges' | 'levelMap' | 'duelRoom';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentLevel, setCurrentLevel] = useState(15);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [quizConfig, setQuizConfig] = useState<{
    theme: string; 
    difficulty: string; 
    mode: string; 
    questionCount: number
  } | null>(null);

  const handleLogin = (name: string) => {
    setIsLoggedIn(true);
    setUserName(name);
    setCurrentPage('home');
  };

  const handleSignup = (name: string) => {
    setIsLoggedIn(true);
    setUserName(name);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setCurrentPage('home');
  };

  const handleQuizClick = () => {
    if (!isLoggedIn) {
      setCurrentPage('login');
    } else {
      setCurrentPage('quizLanding');
    }
  };

  const handleStartQuiz = (theme: string, difficulty: string, mode: string, questionCount: number) => {
    // If Duel mode, go to room creation instead
    if (mode === 'online') {
      setCurrentPage('duelRoom');
    } else {
      setQuizConfig({ theme, difficulty, mode, questionCount });
      setCurrentPage('quiz');
    }
  };

  const handleStartDuelGame = (roomCode: string, isHost: boolean, questionCount: number) => {
    // In real implementation, this would connect to the room
    // For now, start the quiz with the selected question count
    setQuizConfig({ theme: 'mix', difficulty: 'mix', mode: 'online', questionCount });
    setCurrentPage('quiz');
  };

  const handleStoriesClick = () => {
    setCurrentPage('stories');
  };

  const handleHomeClick = () => {
    setCurrentPage('home');
  };

  const handleLoginClick = () => {
    setCurrentPage('login');
  };

  const handleSignupClick = () => {
    setCurrentPage('signup');
  };

  const handleProfileClick = () => {
    setCurrentPage('profile');
  };

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
  };

  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-[#0a0612]">
        {/* Parallax Background */}
        <ParallaxBackground />

        {/* Navigation */}
        <Navigation 
          isLoggedIn={isLoggedIn}
          userName={userName}
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
          onQuizClick={handleQuizClick}
          onStoriesClick={handleStoriesClick}
          onHomeClick={handleHomeClick}
          onAboutClick={() => setCurrentPage('about')}
          onProfileClick={handleProfileClick}
          onLogout={handleLogout}
        />

        {/* Page Content with transitions */}
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HeroSection 
                isLoggedIn={isLoggedIn}
                userName={userName}
                onLoginClick={handleLoginClick}
                onSignupClick={handleSignupClick}
                onQuizClick={handleQuizClick}
              />
              
              {isLoggedIn && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="relative -mt-32 z-20 flex justify-center px-4"
                >
                  <motion.button
                    onClick={handleQuizClick}
                    whileHover={{ scale: 1.08, boxShadow: "0 30px 80px rgba(251, 191, 36, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-6 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 rounded-2xl text-purple-900 text-2xl shadow-2xl shadow-amber-500/50 hover:from-amber-600 hover:via-amber-700 hover:to-amber-600 transition-all relative overflow-hidden group border-4 border-amber-300 cursor-pointer"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white opacity-0 group-hover:opacity-30"
                      animate={{ 
                        background: [
                          'linear-gradient(90deg, transparent 0%, white 50%, transparent 100%)',
                          'linear-gradient(90deg, transparent 100%, white 150%, transparent 200%)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="relative flex items-center gap-3">
                      <motion.span
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        🎮
                      </motion.span>
                      Play Quiz
                      <motion.span
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        🏆
                      </motion.span>
                    </span>
                  </motion.button>
                </motion.div>
              )}

              <FlashCards />
              <BannerCarousel />
              <GenieGuide />
              <Footer />
            </motion.div>
          )}

          {currentPage === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoginPage 
                onLogin={handleLogin}
                 onSwitchToSignup={handleSignupClick}
                onBack={handleHomeClick}
              />
            </motion.div>
          )}

          {currentPage === 'signup' && (
            <motion.div
              key="signup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SignupPage 
                onSignup={handleSignup}
                onBack={handleHomeClick}
                onSwitchToLogin={handleLoginClick}
              />
            </motion.div>
          )}

          {currentPage === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EnhancedProfilePage 
                userName={userName}
                currentLevel={currentLevel}
                onBack={handleHomeClick}
                onLanguageChange={handleLanguageChange}
                onLeaderboardClick={() => setCurrentPage('leaderboard')}
                onGameHistoryClick={() => setCurrentPage('gameHistory')}
                onBadgesClick={() => setCurrentPage('badges')}
                onLevelMapClick={() => setCurrentPage('levelMap')}
              />
            </motion.div>
          )}

          {currentPage === 'quizLanding' && (
            <motion.div
              key="quizLanding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <QuizLandingPage 
                userName={userName}
                onBack={handleHomeClick}
                onStartQuiz={handleStartQuiz}
              />
            </motion.div>
          )}

          {currentPage === 'quiz' && quizConfig && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <QuizPage 
                userName={userName}
                theme={quizConfig.theme}
                difficulty={quizConfig.difficulty}
                mode={quizConfig.mode}
                questionCount={quizConfig.questionCount}
                onBack={() => setCurrentPage('quizLanding')}
              />
            </motion.div>
          )}

          {currentPage === 'stories' && (
            <motion.div
              key="stories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnimatedStoriesPage onBack={handleHomeClick} />
            </motion.div>
          )}

          {currentPage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AboutUsPage onBack={handleHomeClick} />
            </motion.div>
          )}

         {currentPage === 'leaderboard' && (
  <motion.div
    key="leaderboard"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Leaderboard 
      currentUser={userName}
      onBack={() => setCurrentPage('profile')}
    />
  </motion.div>
)}


          {currentPage === 'gameHistory' && (
            <motion.div
              key="gameHistory"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GameHistory 
                userName={userName}
                onBack={() => setCurrentPage('profile')}
              />
            </motion.div>
          )}

          {currentPage === 'badges' && (
            <motion.div
              key="badges"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BadgesSystem 
                userName={userName}
                currentLevel={currentLevel}
                onBack={() => setCurrentPage('profile')}
              />
            </motion.div>
          )}

          {currentPage === 'levelMap' && (
            <motion.div
              key="levelMap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LevelMap 
                currentLevel={currentLevel}
                onBack={() => setCurrentPage('profile')}
              />
            </motion.div>
          )}

          {currentPage === 'duelRoom' && (
            <motion.div
              key="duelRoom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DuelRoom 
                userName={userName}
                onBack={() => setCurrentPage('quizLanding')}
                onStartGame={handleStartDuelGame}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LanguageProvider>
  );
}