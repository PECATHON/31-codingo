import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const banners = [
  {
    id: 1,
    title: 'Journey Through Ancient Palaces',
    description: 'Discover the mysteries hidden within golden halls',
    image: 'https://images.unsplash.com/photo-1605444846256-8b82728af333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBwYWxhY2UlMjBuaWdodCUyMHN0YXJzfGVufDF8fHx8MTc2MzY0NjcyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    accent: 'from-purple-500 to-pink-500',
  },
  {
    id: 2,
    title: 'Fly on Magic Carpets',
    description: 'Soar above the clouds on enchanted adventures',
    image: 'https://images.unsplash.com/photo-1740168254713-1e8695f89ffe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiaWFuJTIwbmlnaHRzJTIwbWFnaWMlMjBjYXJwZXR8ZW58MXx8fHwxNzYzNjQ2NzIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    accent: 'from-cyan-500 to-blue-500',
  },
  {
    id: 3,
    title: 'Uncover Hidden Treasures',
    description: 'Seek the golden riches of legendary tales',
    image: 'https://images.unsplash.com/photo-1717409014701-8e630ff057f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjB0cmVhc3VyZXMlMjBqZXdlbHN8ZW58MXx8fHwxNzYzNjQ2NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    accent: 'from-amber-500 to-orange-500',
  },
  {
    id: 4,
    title: 'Desert Nights of Wonder',
    description: 'Experience the magic under starlit Arabian skies',
    image: 'https://images.unsplash.com/photo-1762255105322-fb3c65c75c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFycnklMjBuaWdodCUyMGRlc2VydCUyMGR1bmVzfGVufDF8fHx8MTc2MzY0NjcyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    accent: 'from-indigo-500 to-purple-500',
  },
];

export function BannerCarousel() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  return (
    <section className="relative py-32 px-4">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <motion.h2 
          className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4"
          animate={{
            backgroundPosition: ['0%', '100%', '0%'],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ backgroundSize: '200% 100%' }}
        >
          Magical Adventures Await
        </motion.h2>
        <p className="text-xl text-purple-200">Step into legendary quests and mystical journeys</p>
      </motion.div>

      {/* Carousel Container */}
      <div className="relative max-w-7xl mx-auto">
        <motion.div 
          className="relative h-[450px] md:h-[600px] overflow-hidden rounded-[2rem] shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          {/* Animated border */}
          <motion.div
            className="absolute inset-0 rounded-[2rem] z-10 pointer-events-none"
            animate={{
              boxShadow: [
                '0 0 30px rgba(251, 191, 36, 0.4), inset 0 0 60px rgba(251, 191, 36, 0.1)',
                '0 0 60px rgba(251, 191, 36, 0.6), inset 0 0 80px rgba(251, 191, 36, 0.2)',
                '0 0 30px rgba(251, 191, 36, 0.4), inset 0 0 60px rgba(251, 191, 36, 0.1)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          <div className="absolute inset-0 border-4 border-amber-400/40 rounded-[2rem] z-10 pointer-events-none" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentBanner}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 300 : -300, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction > 0 ? -300 : 300, scale: 0.8 }}
              transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={banners[currentBanner].image}
                  alt={banners[currentBanner].title}
                  className="w-full h-full object-cover"
                />
                {/* Multi-layer overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className={`absolute inset-0 bg-gradient-to-br ${banners[currentBanner].accent} opacity-20 mix-blend-overlay`} />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8 md:p-16 z-20">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="max-w-3xl"
                >
                  <motion.div
                    className="inline-block mb-4 px-4 py-2 bg-amber-500/30 backdrop-blur-sm rounded-full border border-amber-400/50"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                  >
                    <span className="text-amber-200 text-sm tracking-wider">FEATURED ADVENTURE</span>
                  </motion.div>
                  
                  <h3 className="text-5xl md:text-7xl text-white mb-6 drop-shadow-2xl">
                    {banners[currentBanner].title}
                  </h3>
                  <p className="text-2xl md:text-3xl text-purple-100 mb-8 drop-shadow-lg">
                    {banners[currentBanner].description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(251, 191, 36, 0.4)' }}
                      whileTap={{ scale: 0.95 }}
                      className="px-10 py-5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full text-purple-900 text-lg shadow-2xl shadow-amber-500/50 hover:from-amber-600 hover:to-amber-700 transition-all flex items-center gap-3"
                    >
                      <Play className="size-6 fill-current" />
                      Start Adventure
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-10 py-5 bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-full text-white text-lg hover:bg-white/20 transition-all"
                    >
                      Learn More
                    </motion.button>
                  </div>
                </motion.div>
              </div>

              {/* Magical particles */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-amber-300 rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${10 + Math.random() * 80}%`,
                    boxShadow: '0 0 10px rgba(251, 191, 36, 0.8)'
                  }}
                  animate={{
                    scale: [0, 1.5, 0],
                    opacity: [0, 1, 0],
                    rotate: [0, 180, 360],
                    y: [0, -30, -60],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute inset-0 flex items-center justify-between p-6 pointer-events-none z-30">
            <motion.button
              onClick={goToPrevious}
              whileHover={{ scale: 1.1, x: -8 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto group relative"
            >
              <motion.div
                className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative bg-gradient-to-r from-purple-900 to-purple-800 backdrop-blur-sm p-5 rounded-full border-2 border-amber-400 text-amber-200 shadow-2xl">
                <ChevronLeft className="size-8" />
              </div>
            </motion.button>
            
            <motion.button
              onClick={goToNext}
              whileHover={{ scale: 1.1, x: 8 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto group relative"
            >
              <motion.div
                className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative bg-gradient-to-r from-purple-900 to-purple-800 backdrop-blur-sm p-5 rounded-full border-2 border-amber-400 text-amber-200 shadow-2xl">
                <ChevronRight className="size-8" />
              </div>
            </motion.button>
          </div>

          {/* Progress Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
            {banners.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentBanner ? 1 : -1);
                  setCurrentBanner(index);
                }}
                className="group relative"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                {index === currentBanner && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute inset-0 bg-amber-400 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative w-4 h-4 rounded-full border-2 transition-all ${
                  index === currentBanner
                    ? 'border-amber-400 bg-amber-400 w-12'
                    : 'border-white/50 bg-white/20 hover:bg-white/40'
                }`} />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Ambient glow beneath carousel */}
        <motion.div
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-amber-400/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </section>
  );
}
