export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  theme: string;
  difficulty: string;
}

export const allQuestions: Question[] = [
  // Aladdin Questions
  {
    id: 1,
    question: 'What magical words open the cave in Ali Baba and the Forty Thieves?',
    options: ['Abracadabra', 'Open Sesame', 'Hocus Pocus', 'Alakazam'],
    correctAnswer: 1,
    explanation: '🗝️ The famous phrase "Open Sesame" is the magical command that opens the secret cave filled with treasures stolen by the forty thieves! These words have become iconic in popular culture.',
    theme: 'alibaba',
    difficulty: 'easy'
  },
  {
    id: 2,
    question: 'What did Aladdin find in the magical cave?',
    options: ['A magic carpet', 'A golden crown', 'An oil lamp', 'A treasure chest'],
    correctAnswer: 2,
    explanation: '🪔 Aladdin discovered a special oil lamp that contained a powerful genie! When rubbed, the genie would emerge and grant three wishes. This lamp changed Aladdin\'s life forever!',
    theme: 'aladdin',
    difficulty: 'easy'
  },
  {
    id: 3,
    question: 'Who was the evil sorcerer in Aladdin\'s story?',
    options: ['Jafar', 'Morgana', 'Maleficent', 'Kassim'],
    correctAnswer: 0,
    explanation: '🐍 Jafar was the evil sorcerer who tricked Aladdin into entering the Cave of Wonders. He wanted the magic lamp for himself to gain ultimate power!',
    theme: 'aladdin',
    difficulty: 'easy'
  },
  {
    id: 4,
    question: 'What did the genie grant Aladdin?',
    options: ['One wish', 'Three wishes', 'Five wishes', 'Unlimited wishes'],
    correctAnswer: 1,
    explanation: '✨ The genie granted Aladdin three wishes, as is traditional in Arabian tales! However, there are rules: no killing, no making someone fall in love, and no bringing back the dead.',
    theme: 'aladdin',
    difficulty: 'easy'
  },
  {
    id: 5,
    question: 'What color was the genie in Aladdin\'s lamp?',
    options: ['Red', 'Green', 'Blue', 'Purple'],
    correctAnswer: 2,
    explanation: '💙 The genie from Aladdin\'s lamp is traditionally depicted as blue! This powerful being was trapped in the lamp for thousands of years, waiting to serve whoever freed him.',
    theme: 'aladdin',
    difficulty: 'easy'
  },
  {
    id: 6,
    question: 'What was Princess Jasmine\'s pet tiger named?',
    options: ['Raja', 'Shere Khan', 'Leo', 'Sultan'],
    correctAnswer: 0,
    explanation: '🐯 Princess Jasmine\'s loyal pet tiger was named Raja! Despite being a fierce predator, Raja was gentle with Jasmine and protected her from danger.',
    theme: 'aladdin',
    difficulty: 'medium'
  },

  // Sinbad Questions
  {
    id: 7,
    question: 'How many voyages did Sinbad the Sailor make?',
    options: ['Five', 'Seven', 'Ten', 'Twelve'],
    correctAnswer: 1,
    explanation: '⚓ Sinbad embarked on seven extraordinary voyages, each filled with incredible adventures, mythical creatures, and valuable treasures! Each voyage taught him important lessons.',
    theme: 'sinbad',
    difficulty: 'easy'
  },
  {
    id: 8,
    question: 'What creature did Sinbad encounter that was mistaken for an island?',
    options: ['A whale', 'A giant turtle', 'A giant fish', 'A sea serpent'],
    correctAnswer: 2,
    explanation: '🐟 During his first voyage, Sinbad and his crew landed on what they thought was an island, but it was actually a giant fish! When they lit a fire, the fish woke up and dove underwater!',
    theme: 'sinbad',
    difficulty: 'easy'
  },
  {
    id: 9,
    question: 'What was Sinbad\'s profession?',
    options: ['Prince', 'Sailor', 'Merchant', 'Soldier'],
    correctAnswer: 1,
    explanation: '🌊 Sinbad was a legendary sailor and merchant who embarked on incredible sea voyages! Though he became wealthy, his love for adventure never faded.',
    theme: 'sinbad',
    difficulty: 'easy'
  },
  {
    id: 10,
    question: 'What island did Sinbad encounter diamonds on?',
    options: ['The first voyage', 'The second voyage', 'The third voyage', 'The fifth voyage'],
    correctAnswer: 1,
    explanation: '💎 On his second voyage, Sinbad discovered the legendary Valley of Diamonds! He cleverly used meat to collect diamonds by attracting giant eagles.',
    theme: 'sinbad',
    difficulty: 'medium'
  },
  {
    id: 11,
    question: 'What bird helped Sinbad escape from an island?',
    options: ['Eagle', 'Roc', 'Phoenix', 'Falcon'],
    correctAnswer: 1,
    explanation: '🦅 The mythical Roc, a giant bird strong enough to carry elephants, helped Sinbad escape from various dangers! Sinbad often tied himself to the Roc\'s leg to fly away.',
    theme: 'sinbad',
    difficulty: 'medium'
  },

  // Ali Baba Questions
  {
    id: 12,
    question: 'What did Ali Baba do for a living?',
    options: ['Merchant', 'Farmer', 'Woodcutter', 'Fisherman'],
    correctAnswer: 2,
    explanation: '🪓 Ali Baba was a poor woodcutter who discovered the thieves\' treasure by chance while cutting wood in the forest! His life changed when he overheard the magic words.',
    theme: 'alibaba',
    difficulty: 'easy'
  },
  {
    id: 13,
    question: 'What was the name of Ali Baba\'s brother?',
    options: ['Hassan', 'Kassim', 'Ahmed', 'Omar'],
    correctAnswer: 1,
    explanation: '💰 Kassim was Ali Baba\'s greedy brother who, upon learning about the treasure cave, tried to take more than he could carry and forgot the magic words to exit!',
    theme: 'alibaba',
    difficulty: 'easy'
  },
  {
    id: 14,
    question: 'Who helped Ali Baba defeat the thieves?',
    options: ['His wife', 'His son', 'Morgiana', 'A genie'],
    correctAnswer: 2,
    explanation: '⚔️ Morgiana, the clever slave girl, helped Ali Baba outwit the forty thieves! She discovered the thieves hiding in oil jars and poured boiling oil to defeat them. Her intelligence saved Ali Baba\'s life!',
    theme: 'alibaba',
    difficulty: 'medium'
  },
  {
    id: 15,
    question: 'How many thieves were in Ali Baba\'s tale?',
    options: ['Twenty', 'Thirty', 'Forty', 'Fifty'],
    correctAnswer: 2,
    explanation: '🗡️ There were exactly forty thieves in the famous tale of "Ali Baba and the Forty Thieves"! They had accumulated vast treasures through their robberies.',
    theme: 'alibaba',
    difficulty: 'easy'
  },

  // Scheherazade Questions
  {
    id: 16,
    question: 'For how many nights did Scheherazade tell stories to the king?',
    options: ['One hundred', 'Five hundred', 'One thousand and one', 'Two thousand'],
    correctAnswer: 2,
    explanation: '📚 Scheherazade told captivating stories for 1,001 nights, saving her life each night by leaving the king in suspense! By the end, the king had fallen in love with her wisdom and mercy.',
    theme: 'scheherazade',
    difficulty: 'easy'
  },
  {
    id: 17,
    question: 'How did Scheherazade survive?',
    options: ['By fighting', 'By escaping', 'By telling stories', 'By magic'],
    correctAnswer: 2,
    explanation: '📖 Scheherazade survived by telling captivating stories that kept the king wanting to hear more! She would end each story with a cliffhanger, ensuring he would spare her life for another night.',
    theme: 'scheherazade',
    difficulty: 'easy'
  },
  {
    id: 18,
    question: 'What was Scheherazade\'s father\'s position?',
    options: ['King', 'Vizier', 'Merchant', 'General'],
    correctAnswer: 1,
    explanation: '👨‍⚖️ Scheherazade was the daughter of the king\'s vizier (chief advisor). Despite knowing the king\'s terrible history, she bravely volunteered to marry him to save other young women.',
    theme: 'scheherazade',
    difficulty: 'medium'
  },
  {
    id: 19,
    question: 'What city is often associated with Arabian Nights?',
    options: ['Cairo', 'Baghdad', 'Damascus', 'Jerusalem'],
    correctAnswer: 1,
    explanation: '🕌 Baghdad, the capital of the Abbasid Caliphate during the Islamic Golden Age, is the main setting for many Arabian Nights tales! The city was known for its wealth, learning, and culture.',
    theme: 'scheherazade',
    difficulty: 'medium'
  },

  // Magic Carpet Questions
  {
    id: 20,
    question: 'What was the magic carpet made of?',
    options: ['Silk', 'Cotton', 'Wool', 'Gold threads'],
    correctAnswer: 0,
    explanation: '🧵 The magic carpet was typically described as being made of the finest silk, often woven with golden threads! It could transport riders anywhere they wished instantly.',
    theme: 'magic-carpet',
    difficulty: 'easy'
  },

  // PRACTICE MODE UNLIMITED QUESTIONS - Additional 30+ questions
  {
    id: 21,
    question: 'What was inside the cave of wonders?',
    options: ['Only gold', 'Only jewels', 'Magical treasures and the lamp', 'Nothing'],
    correctAnswer: 2,
    explanation: '✨ The Cave of Wonders contained countless magical treasures, jewels, and most importantly, Aladdin\'s magic lamp! However, the cave would only allow "a diamond in the rough" to enter.',
    theme: 'aladdin',
    difficulty: 'medium'
  },
  {
    id: 22,
    question: 'How did Aladdin win Princess Jasmine\'s heart?',
    options: ['With money', 'With honesty and kindness', 'With magic', 'With power'],
    correctAnswer: 1,
    explanation: '❤️ Aladdin won Princess Jasmine\'s heart by being honest, kind, and treating her as an equal! She fell in love with him for who he truly was, not his wealth or status.',
    theme: 'aladdin',
    difficulty: 'medium'
  },
  {
    id: 23,
    question: 'What giant bird did Sinbad tie himself to?',
    options: ['Phoenix', 'Eagle', 'Roc', 'Condor'],
    correctAnswer: 2,
    explanation: '🦅 The Roc was a mythical giant bird so large it could carry elephants! Sinbad tied himself to the Roc\'s leg to escape from various dangerous situations.',
    theme: 'sinbad',
    difficulty: 'medium'
  },
  {
    id: 24,
    question: 'What did Sinbad trade to become wealthy?',
    options: ['Diamonds', 'Spices and rare goods', 'Gold', 'Magical items'],
    correctAnswer: 1,
    explanation: '🏺 Sinbad became wealthy by trading spices, rare goods, and treasures he discovered during his voyages! He was a skilled merchant and navigator.',
    theme: 'sinbad',
    difficulty: 'hard'
  },
  {
    id: 25,
    question: 'What happened to Ali Baba\'s brother Kassim?',
    options: ['He became rich', 'He forgot the exit words and died', 'He shared the treasure', 'He became king'],
    correctAnswer: 1,
    explanation: '😢 Kassim\'s greed led to his downfall. He entered the cave but took so much treasure that he forgot the magic words to exit. The thieves found and killed him.',
    theme: 'alibaba',
    difficulty: 'hard'
  },
  {
    id: 26,
    question: 'How did Morgiana mark the thieves\' houses?',
    options: ['With chalk', 'With paint', 'She marked all houses', 'With flags'],
    correctAnswer: 2,
    explanation: '🎨 When the thieves marked Ali Baba\'s house with chalk, clever Morgiana marked all the other houses in the same way to confuse them! This saved Ali Baba\'s family.',
    theme: 'alibaba',
    difficulty: 'hard'
  },
  {
    id: 27,
    question: 'What was the king\'s name who listened to Scheherazade?',
    options: ['King Shahryar', 'King Solomon', 'King Aladdin', 'King Sinbad'],
    correctAnswer: 0,
    explanation: '👑 King Shahryar was the Persian king who listened to Scheherazade\'s stories for 1,001 nights. Her stories transformed his heart from vengeful to compassionate.',
    theme: 'scheherazade',
    difficulty: 'hard'
  },
  {
    id: 28,
    question: 'What was Scheherazade\'s sister\'s name?',
    options: ['Jasmine', 'Dinarzad', 'Morgiana', 'Budur'],
    correctAnswer: 1,
    explanation: '👭 Scheherazade\'s younger sister Dinarzad helped her by asking to hear the stories each night, prompting Scheherazade to begin her tales.',
    theme: 'scheherazade',
    difficulty: 'hard'
  },
  {
    id: 29,
    question: 'Can the magic carpet fly through any weather?',
    options: ['Only in clear skies', 'Yes, through all weather', 'Only during day', 'Only at night'],
    correctAnswer: 1,
    explanation: '🌤️ The magic carpet has the power to fly through any weather - storms, wind, rain, or sunshine! Nothing can stop its magical flight.',
    theme: 'magic-carpet',
    difficulty: 'medium'
  },
  {
    id: 30,
    question: 'How many wishes can\'t the genie grant?',
    options: ['No limits', 'Death, love, more wishes', 'Only wealth wishes', 'Only one type'],
    correctAnswer: 1,
    explanation: '🧞 The genie has three rules: cannot kill anyone, cannot make someone fall in love, and cannot bring people back from the dead or grant more wishes!',
    theme: 'aladdin',
    difficulty: 'hard'
  },
];

export function getQuestionsByThemeAndDifficulty(
  theme: string,
  difficulty: string,
  count: number
): Question[] {
  let filtered = allQuestions;
  
  if (theme !== 'mix') {
    filtered = filtered.filter(q => q.theme === theme);
  }
  
  if (difficulty !== 'mix') {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }
  
  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getAllQuestions(): Question[] {
  return [...allQuestions].sort(() => Math.random() - 0.5);
}
