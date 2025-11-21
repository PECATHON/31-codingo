import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, X, BookOpen } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const stories = [
  {
    id: 1,
    title: 'Aladdin',
    description: 'A poor boy finds a magic lamp with a genie who grants wishes.',
    color: 'from-purple-600 to-indigo-600',
    icon: '🪔',
    character: '🧑',
    fullDescription: 'Aladdin was a poor but clever street urchin living in the city of Agrabah. His life changed forever when a mysterious sorcerer tricked him into retrieving a magical lamp from the Cave of Wonders. Inside the lamp lived a powerful genie who could grant three wishes! With the genie\'s help, Aladdin won the heart of Princess Jasmine and defeated the evil Jafar.',
    abilities: ['Found the Magic Lamp', 'Freed the Genie', 'Defeated Jafar', 'Married Princess Jasmine'],
  },
  {
    id: 2,
    title: 'Sinbad',
    description: 'The legendary sailor embarks on seven magnificent voyages.',
    color: 'from-blue-600 to-cyan-600',
    icon: '⚓',
    character: '👨‍✈️',
    fullDescription: 'Sinbad the Sailor was a wealthy merchant from Baghdad who embarked on seven incredible voyages across the seas. He encountered giant birds called Rocs, battled sea monsters, discovered islands of diamonds, met cannibals, and found treasures beyond imagination. Each voyage brought new dangers and exciting adventures!',
    abilities: ['Survived 7 Voyages', 'Battled Sea Monsters', 'Found Diamond Valley', 'Befriended the Roc Bird'],
  },
  {
    id: 3,
    title: 'Ali Baba',
    description: 'Open sesame! Discover the secret cave of the forty thieves.',
    color: 'from-amber-600 to-orange-600',
    icon: '🗝️',
    character: '🧔',
    fullDescription: 'Ali Baba was a poor woodcutter who accidentally discovered the secret hideout of forty thieves. By overhearing their magic password "Open Sesame," he gained access to mountains of stolen treasure. With the help of his clever servant Morgiana, Ali Baba outsmarted the thieves and protected his family from danger.',
    abilities: ['Discovered Secret Cave', 'Learned "Open Sesame"', 'Outsmarted 40 Thieves', 'Saved by Morgiana'],
  },
  {
    id: 4,
    title: 'Scheherazade',
    description: 'The queen who saved her life by telling stories for 1001 nights.',
    color: 'from-pink-600 to-rose-600',
    icon: '👑',
    character: '👸',
    fullDescription: 'Scheherazade was the brave and intelligent daughter of the king\'s vizier. To save herself and other women from the cruel king, she volunteered to marry him and began telling captivating stories every night. She would stop at a cliffhanger, making the king spare her life to hear the ending. For 1,001 nights, her stories transformed the king\'s heart.',
    abilities: ['Master Storyteller', 'Told 1001 Tales', 'Changed the King', 'Saved the Kingdom'],
  },
  {
    id: 5,
    title: 'The Magic Carpet',
    description: 'Soar through the skies on an enchanted flying carpet.',
    color: 'from-emerald-600 to-teal-600',
    icon: '🧞',
    character: '🧞‍♂️',
    fullDescription: 'The Magic Carpet is a legendary enchanted rug that can fly through the air at incredible speeds. Woven with mystical threads and blessed by ancient genies, it responds to the wishes of its rider. The carpet has carried heroes across deserts, over mountains, and through clouds, making impossible journeys possible!',
    abilities: ['Flies Through Air', 'Travels Instantly', 'Never Gets Tired', 'Loyal to Rider'],
  },
  {
    id: 6,
    title: 'The Fisherman',
    description: 'A fisherman discovers a bottle containing a powerful djinn.',
    color: 'from-violet-600 to-purple-600',
    icon: '🎣',
    character: '👨‍🦳',
    fullDescription: 'An old fisherman cast his net into the sea four times, catching only trash. On the fourth cast, he pulled up a mysterious sealed bottle. When he opened it, an enormous djinn erupted in a cloud of smoke! The djinn had been imprisoned for centuries and was angry. Using his wit, the fisherman outsmarted the powerful djinn and gained great rewards.',
    abilities: ['Master Fisherman', 'Freed the Djinn', 'Outsmarted Evil', 'Gained Riches'],
  },
];

function Star() {
  return (
    <motion.svg
      className="size-6 text-amber-400"
      viewBox="0 0 24 24"
      fill="currentColor"
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4-6.3-4.6-6.3 4.6 2.3-7.4-6-4.6h7.6z" />
    </motion.svg>
  );
}

export function FlashCards() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedStory, setSelectedStory] = useState<typeof stories[0] | null>(null);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    updateScrollButtons();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === 'right' ? scrollAmount : -scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Magical background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="inline-block mb-4"
        >
          <Sparkles className="size-12 text-amber-400" />
        </motion.div>
        <motion.h2 
          className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-6"
          animate={{
            backgroundPosition: ['0%', '100%', '0%'],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ backgroundSize: '200% 100%' }}
        >
          Tales of Wonder
        </motion.h2>
        <p className="text-2xl text-purple-200 max-w-2xl mx-auto">
          Explore the timeless stories of the Arabian Nights
        </p>
        
        {/* Decorative line */}
        <motion.div 
          className="mt-8 flex items-center justify-center gap-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-amber-400" />
          <Star />
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-amber-400" />
        </motion.div>
      </motion.div>

      {/* Cards Container */}
      <div className="relative max-w-7xl mx-auto">
        {/* Left Arrow */}
        {canScrollLeft && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-purple-900 to-purple-800 backdrop-blur-sm p-4 rounded-full border-2 border-amber-400 text-amber-200 hover:scale-110 transition-all shadow-2xl shadow-purple-900/50 cursor-pointer"
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="size-8" />
          </motion.button>
        )}

        {/* Right Arrow */}
        {canScrollRight && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-purple-900 to-purple-800 backdrop-blur-sm p-4 rounded-full border-2 border-amber-400 text-amber-200 hover:scale-110 transition-all shadow-2xl shadow-purple-900/50 cursor-pointer"
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="size-8" />
          </motion.button>
        )}

        {/* Scrollable Cards */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto pb-6 px-16 scroll-smooth scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex-shrink-0 w-[350px]"
              style={{ perspective: '1000px' }}
            >
              <motion.div
                whileHover={{ 
                  y: -15,
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.02,
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative h-[480px] rounded-3xl bg-gradient-to-br shadow-2xl overflow-hidden group"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${story.color}`} />
                
                {/* Animated glow overlay */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-30"
                  animate={{
                    background: [
                      'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8) 0%, transparent 50%)',
                      'radial-gradient(circle at 80% 80%, rgba(255,255,255,0.8) 0%, transparent 50%)',
                      'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8) 0%, transparent 50%)',
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-between">
                  {/* Top section */}
                  <div>
                    <motion.div
                      className="text-7xl mb-4"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {story.icon}
                    </motion.div>
                    <h3 className="text-3xl text-white mb-3">{story.title}</h3>
                    <p className="text-lg text-white/90 leading-relaxed">{story.description}</p>
                  </div>

                  {/* Bottom button */}
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedStory(story);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white/40 rounded-xl text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="size-5" />
                    Explore Story
                  </motion.button>
                </div>

                {/* Floating particles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-2xl opacity-40"
                    style={{
                      top: `${20 + i * 15}%`,
                      right: `${5 + i * 10}%`,
                    }}
                    animate={{
                      y: [-10, 10, -10],
                      opacity: [0.2, 0.6, 0.2],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    ✨
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Character Info Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedStory(null)}
            style={{ cursor: 'default' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-2xl w-full bg-gradient-to-br ${selectedStory.color} rounded-3xl border-4 border-amber-400/50 shadow-2xl overflow-hidden`}
            >
              {/* Close button */}
              <motion.button
                onClick={() => setSelectedStory(null)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-6 right-6 z-10 p-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full text-white cursor-pointer"
              >
                <X className="size-6" />
              </motion.button>

              {/* Content */}
              <div className="p-8 md:p-12">
                {/* Character display */}
                <motion.div
                  className="text-9xl mb-6 text-center"
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {selectedStory.character}
                </motion.div>

                {/* Title */}
                <h2 className="text-4xl md:text-5xl text-white text-center mb-4">
                  {selectedStory.title}
                </h2>

                {/* Description */}
                <p className="text-lg md:text-xl text-white/90 text-center mb-8 leading-relaxed">
                  {selectedStory.fullDescription}
                </p>

                {/* Abilities */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                  <h3 className="text-2xl text-amber-200 mb-4 flex items-center gap-2">
                    <Sparkles className="size-6" />
                    Key Achievements
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedStory.abilities.map((ability, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 text-white"
                      >
                        <span className="text-amber-300">✦</span>
                        <span>{ability}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Icon */}
                <div className="text-center">
                  <motion.div
                    className="inline-block text-6xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    {selectedStory.icon}
                  </motion.div>
                </div>
              </div>

              {/* Floating sparkles */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-3xl"
                  style={{
                    top: `${10 + (i % 4) * 25}%`,
                    left: i < 4 ? '5%' : '90%',
                  }}
                  animate={{
                    y: [-15, 15, -15],
                    opacity: [0.2, 0.8, 0.2],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                >
                  ✨
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
