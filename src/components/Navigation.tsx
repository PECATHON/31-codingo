import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Menu, X, Sparkles, Trophy, BookOpen, User, LogOut, Info } from 'lucide-react';
import { MagicalLogo } from './MagicalLogo';

interface NavigationProps {
  isLoggedIn: boolean;
  userName?: string;
  onLoginClick: () => void;
  onSignupClick: () => void;
  onQuizClick: () => void;
  onStoriesClick: () => void;
  onHomeClick: () => void;
  onAboutClick: () => void;
  onProfileClick?: () => void;
  onLogout?: () => void;
}

export function Navigation({
  isLoggedIn,
  userName,
  onLoginClick,
  onSignupClick,
  onQuizClick,
  onStoriesClick,
  onHomeClick,
  onAboutClick,
  onProfileClick,
  onLogout,
}: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-900/95 via-indigo-900/95 to-purple-900/95 backdrop-blur-xl border-b-2 border-amber-400/30 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onHomeClick}
            className="flex items-center gap-3 cursor-pointer group flex-shrink-0"
          >
            <MagicalLogo />
            <div className="hidden sm:flex flex-col">
              <h1 className="text-xl lg:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 group-hover:from-amber-300 group-hover:via-amber-500 group-hover:to-amber-300 transition-all whitespace-nowrap">
                Arabian Nights
              </h1>
              <p className="text-xs text-purple-300 tracking-wider">Quiz Adventures</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 flex-shrink-0">
            {/* Home */}
            <motion.button
              onClick={onHomeClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-3 xl:px-4 py-2 text-sm text-purple-200 hover:text-amber-200 transition-colors group cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="size-4" />
                <span className="hidden xl:inline">Home</span>
              </span>
              <motion.div
                className="absolute inset-0 bg-amber-400/10 rounded-lg scale-0 group-hover:scale-100 transition-transform"
              />
            </motion.button>

            {/* Stories */}
            <motion.button
              onClick={onStoriesClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-3 xl:px-4 py-2 text-sm text-purple-200 hover:text-amber-200 transition-colors group cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <BookOpen className="size-4" />
                <span className="hidden xl:inline">Stories</span>
              </span>
              <motion.div
                className="absolute inset-0 bg-amber-400/10 rounded-lg scale-0 group-hover:scale-100 transition-transform"
              />
            </motion.button>

            {/* About Us */}
            <motion.button
              onClick={onAboutClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-3 xl:px-4 py-2 text-sm text-purple-200 hover:text-amber-200 transition-colors group cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Info className="size-4" />
                <span className="hidden xl:inline">About</span>
              </span>
              <motion.div
                className="absolute inset-0 bg-amber-400/10 rounded-lg scale-0 group-hover:scale-100 transition-transform"
              />
            </motion.button>

            {/* Quizzes */}
            {isLoggedIn && (
              <motion.button
                onClick={onQuizClick}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-3 xl:px-4 py-2 text-sm text-purple-200 hover:text-amber-200 transition-colors group cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Trophy className="size-4" />
                  <span className="hidden xl:inline">Quizzes</span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-amber-400/10 rounded-lg scale-0 group-hover:scale-100 transition-transform"
                />
              </motion.button>
            )}

            {/* User section */}
            {isLoggedIn && userName ? (
              <>
                {/* My Profile */}
                <motion.button
                  onClick={onProfileClick}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-3 xl:px-4 py-2 text-sm text-purple-200 hover:text-amber-200 transition-colors group cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <User className="size-4" />
                    <span className="hidden xl:inline">Profile</span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-amber-400/10 rounded-lg scale-0 group-hover:scale-100 transition-transform"
                  />
                </motion.button>

                {/* User greeting */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-3 py-1.5 bg-gradient-to-r from-purple-800/80 to-indigo-800/80 border border-amber-400/40 rounded-full shadow-lg backdrop-blur-sm hidden xl:block"
                >
                  <span className="text-amber-200 text-sm flex items-center gap-1.5">
                    <span className="text-xs">👋</span>
                    <span className="max-w-[100px] truncate">{userName}</span>
                  </span>
                </motion.div>

                {/* Logout */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onLogout}
                  className="px-3 xl:px-4 py-1.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 border border-red-400/50 text-white rounded-full transition-all shadow-lg flex items-center gap-1.5 cursor-pointer text-sm"
                >
                  <LogOut className="size-3.5" />
                  <span className="hidden xl:inline">Logout</span>
                </motion.button>
              </>
            ) : (
              <>
                {/* Login */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onLoginClick}
                  className="px-4 xl:px-5 py-2 border border-amber-400/60 text-amber-200 rounded-full hover:bg-amber-400 hover:text-purple-900 transition-all shadow-lg cursor-pointer text-sm"
                >
                  Login
                </motion.button>

                {/* Sign Up */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onSignupClick}
                  className="px-4 xl:px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-purple-900 rounded-full transition-all shadow-lg cursor-pointer text-sm"
                >
                  Sign Up
                </motion.button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-amber-400 hover:bg-purple-800/50 rounded-lg transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-gradient-to-b from-purple-900/98 to-indigo-900/98 backdrop-blur-xl border-t border-amber-400/20 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-3">
              <motion.button
                whileHover={{ scale: 1.02, x: 10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onHomeClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full px-6 py-4 text-left text-purple-200 hover:text-amber-200 hover:bg-purple-800/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer"
              >
                <Sparkles className="size-5" />
                Home
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, x: 10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onStoriesClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full px-6 py-4 text-left text-purple-200 hover:text-amber-200 hover:bg-purple-800/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer"
              >
                <BookOpen className="size-5" />
                Stories
              </motion.button>

              {isLoggedIn && (
                <>
                  <motion.button
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onQuizClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-6 py-4 text-left text-purple-200 hover:text-amber-200 hover:bg-purple-800/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer"
                  >
                    <Trophy className="size-5" />
                    Quizzes
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onProfileClick?.();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-6 py-4 text-left text-purple-200 hover:text-amber-200 hover:bg-purple-800/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer"
                  >
                    <User className="size-5" />
                    My Profile
                  </motion.button>

                  <div className="px-6 py-4 bg-purple-800/50 border-2 border-amber-400/30 rounded-xl">
                    <p className="text-amber-200 flex items-center gap-2">
                      <span>👋</span>
                      Welcome, {userName}!
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onLogout?.();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="size-5" />
                    Logout
                  </motion.button>
                </>
              )}

              {!isLoggedIn && (
                <>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onLoginClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-6 py-4 border-2 border-amber-400/60 text-amber-200 rounded-xl hover:bg-amber-400 hover:text-purple-900 transition-all cursor-pointer"
                  >
                    Login
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onSignupClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-purple-900 rounded-xl transition-all cursor-pointer"
                  >
                    Sign Up
                  </motion.button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative bottom glow */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.nav>
  );
}