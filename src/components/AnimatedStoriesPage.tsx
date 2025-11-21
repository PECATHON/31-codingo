import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowLeft, BookOpen, Play } from 'lucide-react';

interface AnimatedStoriesPageProps {
  onBack: () => void;
}

const stories = [
  {
    id: 'aladdin',
    title: 'Aladdin and the Magic Lamp',
    icon: '🪔',
    color: 'from-amber-600 to-orange-600',
    character: {
      name: 'Aladdin',
      image: '🧑',
      description: 'A poor but kind-hearted boy from the streets of Agrabah',
    },
    story: `In the bustling city of Agrabah, there lived a poor but clever boy named Aladdin. One day, a mysterious sorcerer approached him with an offer to retrieve a magical lamp from a dangerous cave.

The sorcerer promised Aladdin riches beyond imagination, but he had evil intentions. When Aladdin entered the Cave of Wonders, he found treasures glittering in every direction. Among them was an old, dusty lamp.

As Aladdin picked up the lamp, he accidentally rubbed it, and suddenly, a massive blue genie appeared in a cloud of smoke! "I am the Genie of the Lamp," he declared. "You have freed me, and I shall grant you three wishes!"

Aladdin couldn't believe his luck. He used his wishes wisely - first to escape the cave, then to win the heart of Princess Jasmine, and finally, to defeat the evil sorcerer Jafar who tried to steal the lamp.

In the end, Aladdin used his final wish to set the Genie free. The Genie, grateful for his freedom, remained Aladdin's best friend forever.`,
  },
  {
    id: 'sinbad',
    title: 'Sinbad the Sailor',
    icon: '⚓',
    color: 'from-blue-600 to-cyan-600',
    character: {
      name: 'Sinbad',
      image: '👨‍✈️',
      description: 'A legendary sailor who embarked on seven incredible voyages',
    },
    story: `Sinbad was a wealthy merchant who couldn't resist the call of the sea. His first voyage began on a beautiful sunny day when his ship set sail for distant lands.

During one voyage, Sinbad and his crew spotted what they thought was a small island. They anchored their ship and built a fire to cook their meals. But suddenly, the "island" began to move! It was actually a giant sleeping fish!

The fish dove underwater, and Sinbad was thrown into the ocean. He grabbed onto a piece of wood and floated for days until he reached a real island. There, he discovered the legendary Valley of Diamonds, where precious gems littered the ground.

To collect the diamonds, Sinbad tied pieces of meat to himself. Giant eagles, thinking he was food, carried him out of the valley. When they landed, Sinbad escaped with pockets full of diamonds!

Over seven voyages, Sinbad encountered the mighty Roc bird, battled sea monsters, met mysterious island people, and discovered countless treasures. Each adventure made him wiser and more famous throughout the land.`,
  },
  {
    id: 'alibaba',
    title: 'Ali Baba and the Forty Thieves',
    icon: '🗝️',
    color: 'from-purple-600 to-pink-600',
    character: {
      name: 'Ali Baba',
      image: '🧔',
      description: 'A poor woodcutter who discovered the thieves\' secret cave',
    },
    story: `Ali Baba was a poor woodcutter who worked hard every day to feed his family. One afternoon, while cutting wood in the forest, he heard the sound of horses approaching.

Fearing robbers, Ali Baba climbed a tree to hide. From his hiding spot, he watched as forty fierce-looking men on horseback stopped in front of a large rock.

"Open Sesame!" shouted their leader. Magically, the rock split open, revealing a hidden cave! The thieves entered, and after some time, they came out carrying sacks. "Close Sesame!" the leader commanded, and the cave sealed shut.

After the thieves left, Ali Baba climbed down and stood before the rock. "Open Sesame!" he said nervously. To his amazement, the cave opened! Inside, he found mountains of gold, jewels, and treasures stolen by the forty thieves.

Ali Baba took just enough gold to help his family and left. However, his greedy brother Kassim forced Ali Baba to reveal the secret. Kassim rushed to the cave but took so much treasure that he forgot the magic words to exit!

The thieves discovered Kassim and became suspicious. They marked Ali Baba's house to attack him, but clever Morgiana, Ali Baba's servant girl, saved everyone by outsmarting the forty thieves, one by one, until none remained.`,
  },
  {
    id: 'scheherazade',
    title: 'Scheherazade\'s Tales',
    icon: '👑',
    color: 'from-rose-600 to-red-600',
    character: {
      name: 'Scheherazade',
      image: '👸',
      description: 'The wise daughter of the vizier who saved her kingdom with stories',
    },
    story: `Long ago, there was a king named Shahryar who had been betrayed and became cruel. Every day, he married a new woman, and every morning, he ordered her execution. The kingdom lived in fear.

Scheherazade, the daughter of the king's vizier, was beautiful, wise, and incredibly brave. Despite her father's protests, she volunteered to marry the king, armed with a clever plan.

On their wedding night, Scheherazade began telling the king a fascinating story about brave heroes, magical creatures, and distant lands. Just as the story reached its most exciting part, she stopped.

"The night has ended, Your Majesty," she said. "I shall continue tomorrow... if you wish." The king, desperate to hear the ending, spared her life for one more day.

The next night, Scheherazade finished that story but immediately began an even more exciting one! Again, she stopped at a cliffhanger. Night after night, for one thousand and one nights, she told stories that captivated the king.

She spoke of Aladdin's magic lamp, Sinbad's voyages, Ali Baba's adventures, and countless other tales. Each story taught lessons of wisdom, kindness, and justice.

After 1,001 nights, the king had fallen deeply in love with Scheherazade's wisdom and mercy. He had completely changed, becoming a just and kind ruler. Scheherazade had saved not only herself but her entire kingdom through the power of storytelling.`,
  },
];

export function AnimatedStoriesPage({ onBack }: AnimatedStoriesPageProps) {
  const [selectedStory, setSelectedStory] = useState<typeof stories[0] | null>(null);
  const [isReading, setIsReading] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-x-hidden" style={{ cursor: 'default' }}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, -200],
              opacity: [0, 0.2, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {['📖', '🌟', '✨', '🌙'][Math.floor(Math.random() * 4)]}
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.button
          onClick={() => {
            if (isReading) {
              setIsReading(false);
            } else if (selectedStory) {
              setSelectedStory(null);
            } else {
              onBack();
            }
          }}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer"
        >
          <ArrowLeft className="size-5" />
          Back
        </motion.button>

        <AnimatePresence mode="wait">
          {!selectedStory && (
            <motion.div
              key="story-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-12">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="inline-block mb-4"
                >
                  <BookOpen className="size-20 text-amber-400" />
                </motion.div>
                <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
                  Arabian Nights Stories
                </h1>
                <p className="text-xl text-purple-200">Click to read magical tales from ancient Arabia</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {stories.map((story, index) => (
                  <motion.div
                    key={story.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    onClick={() => setSelectedStory(story)}
                    className={`relative p-8 bg-gradient-to-br ${story.color} rounded-3xl border-4 border-amber-400/30 cursor-pointer overflow-hidden group`}
                  >
                    {/* Animated background effect */}
                    <motion.div
                      className="absolute inset-0 bg-white/0 group-hover:bg-white/10"
                      animate={{
                        background: [
                          'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                          'radial-gradient(circle at 100% 100%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                          'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />

                    <div className="relative z-10">
                      <motion.div
                        className="text-6xl mb-4"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {story.icon}
                      </motion.div>
                      <h3 className="text-3xl text-white mb-3">{story.title}</h3>
                      <div className="flex items-center gap-3 text-white/90 mb-4">
                        <span className="text-3xl">{story.character.image}</span>
                        <div>
                          <p className="text-sm opacity-80">Character:</p>
                          <p>{story.character.name}</p>
                        </div>
                      </div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-2 text-amber-200"
                      >
                        <Play className="size-5" />
                        <span>Read Story</span>
                      </motion.div>
                    </div>

                    {/* Floating sparkles */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-2xl"
                        style={{
                          top: `${20 + i * 30}%`,
                          right: `${10 + i * 10}%`,
                        }}
                        animate={{
                          y: [-10, 10, -10],
                          opacity: [0.3, 0.7, 0.3],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.5,
                        }}
                      >
                        ✨
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {selectedStory && !isReading && (
            <motion.div
              key="character-info"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-3xl mx-auto"
            >
              <motion.div
                className={`p-12 bg-gradient-to-br ${selectedStory.color} rounded-3xl border-4 border-amber-400/50 shadow-2xl`}
              >
                <motion.div
                  className="text-9xl mb-8 text-center"
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {selectedStory.character.image}
                </motion.div>
                
                <h2 className="text-5xl text-white text-center mb-4">{selectedStory.character.name}</h2>
                <p className="text-2xl text-white/90 text-center mb-8">{selectedStory.character.description}</p>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
                  <h3 className="text-3xl text-amber-200 mb-4 flex items-center gap-3">
                    <BookOpen className="size-8" />
                    About This Story
                  </h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    {selectedStory.story.split('\n\n')[0]}
                  </p>
                </div>

                <motion.button
                  onClick={() => setIsReading(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-purple-900 rounded-2xl text-2xl flex items-center justify-center gap-3 cursor-pointer shadow-2xl"
                >
                  <Play className="size-8" />
                  Start Reading
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {selectedStory && isReading && (
            <motion.div
              key="reading-story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-gradient-to-br from-purple-900/90 to-indigo-900/90 backdrop-blur-xl rounded-3xl border-4 border-amber-400/30 p-8 md:p-12 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl">{selectedStory.icon}</span>
                    <div>
                      <h2 className="text-3xl md:text-4xl text-amber-400">{selectedStory.title}</h2>
                      <p className="text-purple-300">A tale of magic and adventure</p>
                    </div>
                  </div>
                  <motion.div
                    className="text-4xl"
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {selectedStory.character.image}
                  </motion.div>
                </div>

                <div className="prose prose-lg prose-invert max-w-none">
                  {selectedStory.story.split('\n\n').map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.3 }}
                      className="text-purple-100 text-lg md:text-xl leading-relaxed mb-6"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="mt-12 pt-8 border-t-2 border-amber-400/30 text-center"
                >
                  <p className="text-amber-400 text-2xl mb-6">✨ The End ✨</p>
                  <motion.button
                    onClick={() => {
                      setIsReading(false);
                      setSelectedStory(null);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full text-xl cursor-pointer shadow-xl"
                  >
                    Read Another Story
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}