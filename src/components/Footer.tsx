import { motion } from 'motion/react';
import { Sparkles, Moon, Star, Heart, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-32 overflow-hidden">
      {/* Top ornamental border with golden pattern */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      
      {/* Arabic pattern border */}
      <div className="absolute top-0 left-0 right-0 h-32 opacity-10">
        <svg width="100%" height="100%" className="w-full h-full">
          <defs>
            <pattern id="footerPattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path 
                d="M40,0 Q50,10 40,20 Q30,10 40,0 M20,20 Q30,30 40,20 Q30,10 20,20 M40,20 Q50,30 60,20 Q50,10 40,20 M40,40 Q30,50 40,60 Q50,50 40,40" 
                fill="none" 
                stroke="#fbbf24" 
                strokeWidth="2"
              />
              <circle cx="40" cy="40" r="5" fill="#fbbf24" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footerPattern)" />
        </svg>
      </div>

      {/* Magical floating lamps at top */}
      <div className="absolute top-0 left-0 right-0 -translate-y-1/2 flex justify-center gap-12 md:gap-24">
        {[...Array(7)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              rotate: [0, 10, -10, 0],
              y: [0, -8, 0]
            }}
            transition={{ 
              duration: 3 + i * 0.3, 
              repeat: Infinity,
              delay: i * 0.2
            }}
            className={i % 2 === 0 ? "hidden md:block" : ""}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-amber-400 blur-xl opacity-50"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
              <Sparkles className="relative size-10 text-amber-400" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/30 to-purple-900/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-4 pt-24 pb-8">
        {/* Top section with logo and tagline */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="flex items-center justify-center gap-4 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="relative"
            >
              <Sparkles className="size-16 text-amber-400" />
              <motion.div
                className="absolute inset-0 bg-amber-400 blur-xl opacity-50"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <div>
              <h3 className="text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 tracking-wide">
                Arabian Nights
              </h3>
              <p className="text-xl text-purple-300 tracking-widest">Quiz Adventures</p>
            </div>
          </motion.div>
          <motion.p 
            className="text-xl text-purple-200 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Embark on a magical journey through timeless tales. Test your knowledge 
            and discover the wonders of Arabian Nights.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-2xl text-amber-300 mb-6 flex items-center gap-2">
              <Star className="size-6 fill-amber-400 text-amber-400" />
              About Us
            </h4>
            <p className="text-purple-200 leading-relaxed">
              We bring ancient stories to life through interactive quizzes and magical experiences.
            </p>
            <div className="flex items-start gap-3 text-purple-200 hover:text-amber-200 transition-colors cursor-pointer">
              <Mail className="size-5 mt-1" />
              <span>magic@arabiannights.com</span>
            </div>
            <div className="flex items-start gap-3 text-purple-200 hover:text-amber-200 transition-colors cursor-pointer">
              <MapPin className="size-5 mt-1" />
              <span>Land of 1001 Tales</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-2xl text-amber-300 mb-6 flex items-center gap-2">
              <Sparkles className="size-6 text-amber-400" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Home', 'Stories', 'Quizzes', 'Leaderboard', 'About Us', 'Blog'].map((link, i) => (
                <motion.li 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="group cursor-pointer"
                >
                  <span className="text-lg text-purple-200 group-hover:text-amber-200 transition-colors flex items-center gap-2">
                    <motion.span
                      className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100"
                      whileHover={{ scale: 1.5 }}
                    />
                    {link}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-2xl text-amber-300 mb-6 flex items-center gap-2">
              <Heart className="size-6 fill-amber-400 text-amber-400" />
              Support
            </h4>
            <ul className="space-y-3">
              {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'FAQ', 'Community'].map((link, i) => (
                <motion.li 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="group cursor-pointer"
                >
                  <span className="text-lg text-purple-200 group-hover:text-amber-200 transition-colors flex items-center gap-2">
                    <motion.span
                      className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100"
                      whileHover={{ scale: 1.5 }}
                    />
                    {link}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div>
              <h4 className="text-2xl text-amber-300 mb-6 flex items-center gap-2">
                <Moon className="size-6 text-amber-400" />
                Connect
              </h4>
              
              {/* Social Icons */}
              <div className="flex gap-3 mb-6 flex-wrap">
                {[
                  { emoji: '📱', label: 'App' },
                  { emoji: '🐦', label: 'Twitter' },
                  { emoji: '📘', label: 'Facebook' },
                  { emoji: '📷', label: 'Instagram' },
                ].map((social, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    className="group relative w-14 h-14 rounded-xl bg-gradient-to-br from-purple-800/50 to-purple-900/50 border border-amber-400/30 flex items-center justify-center text-2xl hover:border-amber-400 transition-all overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="relative z-10">{social.emoji}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-purple-200 mb-3">Subscribe for magical updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-purple-900/30 border border-amber-400/30 rounded-xl text-purple-100 placeholder-purple-400 focus:outline-none focus:border-amber-400 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl text-purple-900 hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg"
                >
                  ✨
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider with animated stars */}
        <div className="relative my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-amber-400/30" />
          </div>
          <div className="relative flex justify-center gap-8">
            {[Star, Moon, Star].map((Icon, i) => (
              <motion.div
                key={i}
                animate={{ rotate: i === 1 ? -360 : 360 }}
                transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
                className="bg-gradient-to-br from-purple-900 to-purple-800 p-4 rounded-full border-2 border-amber-400/40"
              >
                <Icon className={`size-7 text-amber-400 ${i !== 1 ? 'fill-amber-400' : ''}`} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <motion.div 
          className="text-center space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-purple-300">
            © {currentYear} Arabian Nights Quiz Adventures. All magical rights reserved.
          </p>
          <motion.p
            className="text-amber-200/70 flex items-center justify-center gap-2"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="size-5" />
            Made with magic and wonder
            <Sparkles className="size-5" />
          </motion.p>
        </motion.div>
      </div>

      {/* Floating particles throughout footer */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-amber-300 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Bottom gradient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-48 bg-amber-400/10 rounded-full blur-3xl" />
    </footer>
  );
}
