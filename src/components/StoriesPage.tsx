import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StoriesPageProps {
  onBack: () => void;
}

const stories = [
  {
    id: 1,
    title: 'Aladdin and the Magic Lamp',
    excerpt: 'In the bustling streets of an Arabian city, a poor boy named Aladdin discovers a magical lamp containing a powerful genie who can grant wishes beyond imagination...',
    fullStory: 'Aladdin was a poor boy living in a faraway city in Arabia. One day, a sorcerer approached him, claiming to be his uncle. The sorcerer led Aladdin to a magical cave filled with treasures and asked him to retrieve a special oil lamp. When Aladdin rubbed the lamp, a mighty genie appeared, granting him three wishes! With the genie\'s help, Aladdin married Princess Jasmine and became wealthy beyond his wildest dreams. But the evil sorcerer returned to steal the lamp...',
    image: 'https://images.unsplash.com/photo-1671063164379-f990f604103f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGFkZGluJTIwbWFnaWMlMjBjYXJwZXQlMjBmbHlpbmd8ZW58MXx8fHwxNzYzNjYxNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-purple-600 to-indigo-600',
    icon: '🪔'
  },
  {
    id: 2,
    title: 'Sinbad the Sailor',
    excerpt: 'Join the legendary sailor Sinbad on seven incredible voyages across mysterious seas, encountering giant birds, treasure islands, and magical creatures...',
    fullStory: 'Sinbad was a wealthy merchant from Baghdad who embarked on seven extraordinary voyages. On his first voyage, his ship was attacked by a giant fish so large it was mistaken for an island. On another voyage, he encountered the mighty Roc, a bird so huge it could carry elephants. In his adventures, Sinbad faced storms, pirates, and incredible monsters, always returning with tales of wonder and treasures beyond measure.',
    image: 'https://images.unsplash.com/photo-1480742444427-f4bb0573e315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5iYWQlMjBzaGlwJTIwb2NlYW4lMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzNjYxNTI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-blue-600 to-cyan-600',
    icon: '⚓'
  },
  {
    id: 3,
    title: 'Ali Baba and the Forty Thieves',
    excerpt: 'Discover the secret cave that opens with the magic words "Open Sesame," filled with treasures stolen by forty cunning thieves...',
    fullStory: 'Ali Baba was a poor woodcutter who one day discovered forty thieves entering a cave by saying "Open Sesame!" The cave was filled with stolen gold and jewels. Ali Baba took some treasure home, but his greedy brother Cassim learned the secret and was trapped in the cave. With the help of his clever servant Morgiana, Ali Baba outwitted the thieves and kept the treasure, using it to help the poor in his village.',
    image: 'https://images.unsplash.com/photo-1573918025185-2142738aaa00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiaWFuJTIwdHJlYXN1cmUlMjBnb2xkJTIwamV3ZWxzfGVufDF8fHx8MTc2MzY2MTUyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-amber-600 to-orange-600',
    icon: '🗝️'
  },
  {
    id: 4,
    title: 'Scheherazade and the Thousand Tales',
    excerpt: 'The brave queen who saved her life and an entire kingdom by telling captivating stories every night for a thousand and one nights...',
    fullStory: 'King Shahryar, betrayed by his first wife, married a new bride each day and had her executed the next morning. Scheherazade, the clever daughter of the vizier, volunteered to marry the king. On their wedding night, she began telling him a fascinating tale but stopped at dawn, leaving the story unfinished. The king, eager to hear the conclusion, spared her life for one more day. This continued for 1,001 nights, during which Scheherazade told him tales of adventure, magic, and wisdom. By the end, the king had fallen in love with her and abandoned his cruel practice.',
    image: 'https://images.unsplash.com/photo-1743013176086-8659cdf44747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hlaGVyYXphZGUlMjBxdWVlbiUyMGFyYWJpYW58ZW58MXx8fHwxNzYzNjYxNTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-pink-600 to-rose-600',
    icon: '👑'
  },
  {
    id: 5,
    title: 'The Fisherman and the Jinni',
    excerpt: 'A poor fisherman discovers a sealed bottle in the sea. When he opens it, an angry jinni emerges, threatening to kill him...',
    fullStory: 'A poor fisherman cast his net four times. On the fourth try, he pulled up a strange copper jar sealed with Solomon\'s seal. When he opened it, smoke poured out and formed into a terrifying jinni who had been imprisoned for centuries. The jinni declared he would kill the fisherman, but the clever fisherman tricked the jinni back into the bottle. He only agreed to release the jinni again after the jinni swore to help him instead. The jinni then led the fisherman to a magical lake with colorful fish, which brought the fisherman great fortune.',
    image: 'https://images.unsplash.com/photo-1733061118163-d30da1b07507?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5pZSUyMGxhbXAlMjBtYWdpYyUyMHNtb2tlfGVufDF8fHx8MTc2MzY2MTUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-violet-600 to-purple-600',
    icon: '🎣'
  },
  {
    id: 6,
    title: 'The Enchanted Horse',
    excerpt: 'A magical mechanical horse that can fly through the skies, leading to adventures across kingdoms and the rescue of a beautiful princess...',
    fullStory: 'A Persian prince received a magical mechanical horse as a gift from an inventor. The horse could fly through the air, controlled by pegs on its shoulders. The prince flew to distant lands where he met and fell in love with a beautiful princess. However, the jealous inventor tried to steal the princess. Using his wit and the magical horse, the prince rescued the princess, defeated the inventor, and returned to Persia where they were married in a grand celebration.',
    image: 'https://images.unsplash.com/photo-1570206976996-53f1027fbd1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiaWFuJTIwcGFsYWNlJTIwbmlnaHQlMjBkZXNlcnR8ZW58MXx8fHwxNzYzNjYxNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-emerald-600 to-teal-600',
    icon: '🐎'
  },
];

export function StoriesPage({ onBack }: StoriesPageProps) {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 overflow-x-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-12"
      >
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8"
        >
          <ArrowLeft className="size-5" />
          Back to Home
        </motion.button>

        <div className="text-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <BookOpen className="size-16 text-amber-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
            Tales of Wonder
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 max-w-3xl mx-auto">
            Immerse yourself in the timeless stories of the Arabian Nights
          </p>
        </div>
      </motion.div>

      {/* Stories Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative"
          >
            {/* Card */}
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-400/30">
              {/* Background Image */}
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90`} />
                <div className={`absolute inset-0 bg-gradient-to-br ${story.color} opacity-30 mix-blend-overlay`} />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8 z-10">
                {/* Icon */}
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl mb-4 filter drop-shadow-2xl"
                >
                  {story.icon}
                </motion.div>

                {/* Title */}
                <h2 className="text-3xl text-white mb-4 drop-shadow-lg">
                  {story.title}
                </h2>

                {/* Excerpt */}
                <p className="text-purple-100 mb-4 line-clamp-3">
                  {story.excerpt}
                </p>

                {/* Read More Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl text-purple-900 shadow-xl hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="size-5" />
                  Read Story
                </motion.button>
              </div>

              {/* Magical sparkles */}
              {[...Array(6)].map((_, i) => (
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
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}

              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-amber-400/0 to-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </motion.div>
        ))}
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