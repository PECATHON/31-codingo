import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu' | 'kn' | 'ml' | 'pa';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.stories': 'Stories',
    'nav.quizzes': 'Quizzes',
    'nav.profile': 'My Profile',
    'nav.welcome': 'Welcome',
    'nav.logout': 'Logout',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    
    // Hero
    'hero.title': 'Arabian Nights Quiz Adventures',
    'hero.subtitle': 'Embark on a magical journey through 1001 tales',
    'hero.playQuiz': 'Play Quiz',
    
    // Quiz
    'quiz.chooseAdventure': 'Choose Your Adventure',
    'quiz.ready': 'Ready for the challenge',
    'quiz.selectTheme': 'Select Your Theme',
    'quiz.chooseDifficulty': 'Choose Difficulty',
    'quiz.selectMode': 'Select Game Mode',
    'quiz.howManyQuestions': 'How Many Questions?',
    'quiz.questions': 'Questions',
    'quiz.back': 'Back',
    'quiz.backToHome': 'Back to Home',
    'quiz.score': 'Score',
    'quiz.question': 'Question',
    'quiz.of': 'of',
    'quiz.nextQuestion': 'Next Question →',
    'quiz.viewResults': 'View Results 🏆',
    'quiz.complete': 'Quiz Complete!',
    'quiz.greatJob': 'Great job',
    'quiz.tryAgain': 'Try Again',
    
    // Profile
    'profile.title': 'My Profile',
    'profile.level': 'Level',
    'profile.rank': 'Rank',
    'profile.quizzes': 'Quizzes',
    'profile.totalPoints': 'Total Points',
    'profile.accuracy': 'Accuracy',
    'profile.bestStreak': 'Best Streak',
    'profile.achievements': 'Achievements',
    'profile.language': 'Language',
    'profile.gameHistory': 'Game History',
    'profile.leaderboard': 'Leaderboard',
    'profile.badges': 'Badges',
    
    // Game Modes
    'mode.solo': 'Solo Quest',
    'mode.solo.desc': 'Challenge yourself at your own pace',
    'mode.duel': 'Duel Mode',
    'mode.duel.desc': 'Compete with friends online in real-time',
    'mode.practice': 'Practice Mode',
    'mode.practice.desc': 'Learn without time pressure',
    'mode.rush': 'Rush Mode',
    'mode.rush.desc': 'Race against the clock - 30 seconds per question!',
    
    // Difficulty
    'difficulty.easy': 'Easy',
    'difficulty.medium': 'Medium',
    'difficulty.hard': 'Hard',
    
    // Room
    'room.create': 'Create Room',
    'room.join': 'Join Room',
    'room.code': 'Room Code',
    'room.maxPlayers': 'Max Players',
    'room.waiting': 'Waiting for players...',
    'room.start': 'Start Game',
    
    // Common
    'common.loading': 'Loading...',
    'common.submit': 'Submit',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.edit': 'Edit',
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.stories': 'कहानियां',
    'nav.quizzes': 'क्विज़',
    'nav.profile': 'मेरी प्रोफ़ाइल',
    'nav.welcome': 'स्वागत है',
    'nav.logout': 'लॉगआउट',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइन अप करें',
    
    // Hero
    'hero.title': 'अरेबियन नाइट्स क्विज़ एडवेंचर',
    'hero.subtitle': '1001 कहानियों की जादुई यात्रा पर निकलें',
    'hero.playQuiz': 'क्विज़ खेलें',
    
    // Quiz
    'quiz.chooseAdventure': 'अपना साहसिक कार्य चुनें',
    'quiz.ready': 'चुनौती के लिए तैयार',
    'quiz.selectTheme': 'अपनी थीम चुनें',
    'quiz.chooseDifficulty': 'कठिनाई चुनें',
    'quiz.selectMode': 'गेम मोड चुनें',
    'quiz.howManyQuestions': 'कितने प्रश्न?',
    'quiz.questions': 'प्रश्न',
    'quiz.back': 'वापस',
    'quiz.backToHome': 'होम पर वापस',
    'quiz.score': 'स्कोर',
    'quiz.question': 'प्रश्न',
    'quiz.of': 'का',
    'quiz.nextQuestion': 'अगला प्रश्न →',
    'quiz.viewResults': 'परिणाम देखें 🏆',
    'quiz.complete': 'क्विज़ पूर्ण!',
    'quiz.greatJob': 'बहुत अच्छा',
    'quiz.tryAgain': 'फिर से कोशिश करें',
    
    // Profile
    'profile.title': 'मेरी प्रोफ़ाइल',
    'profile.level': 'स्तर',
    'profile.rank': 'रैंक',
    'profile.quizzes': 'क्विज़',
    'profile.totalPoints': 'कुल अंक',
    'profile.accuracy': 'सटीकता',
    'profile.bestStreak': 'सर्वश्रेष्ठ स्ट्रीक',
    'profile.achievements': 'उपलब्धियां',
    'profile.language': 'भाषा',
    'profile.gameHistory': 'गेम इतिहास',
    'profile.leaderboard': 'लीडरबोर्ड',
    'profile.badges': 'बैज',
    
    // Game Modes
    'mode.solo': 'एकल खोज',
    'mode.solo.desc': 'अपनी गति से चुनौती दें',
    'mode.duel': 'द्वंद्व मोड',
    'mode.duel.desc': 'दोस्तों के साथ वास्तविक समय में प्रतिस्पर्धा करें',
    'mode.practice': 'अभ्यास मोड',
    'mode.practice.desc': 'बिना समय के दबाव के सीखें',
    'mode.rush': 'रश मोड',
    'mode.rush.desc': 'घड़ी के खिलाफ दौड़ - प्रति प्रश्न 30 सेकंड!',
    
    // Difficulty
    'difficulty.easy': 'आसान',
    'difficulty.medium': 'मध्यम',
    'difficulty.hard': 'कठिन',
    
    // Room
    'room.create': 'कमरा बनाएं',
    'room.join': 'कमरे में शामिल हों',
    'room.code': 'कमरा कोड',
    'room.maxPlayers': 'अधिकतम खिलाड़ी',
    'room.waiting': 'खिलाड़ियों की प्रतीक्षा में...',
    'room.start': 'गेम शुरू करें',
    
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.submit': 'जमा करें',
    'common.cancel': 'रद्द करें',
    'common.save': 'सहेजें',
    'common.edit': 'संपादित करें',
  },
  bn: {
    'nav.home': 'হোম',
    'nav.stories': 'গল্প',
    'nav.quizzes': 'কুইজ',
    'nav.profile': 'আমার প্রোফাইল',
    'hero.title': 'আরবিয়ান নাইটস কুইজ অ্যাডভেঞ্চার',
    'hero.playQuiz': 'কুইজ খেলুন',
    'quiz.chooseAdventure': 'আপনার দুঃসাহসিক কাজ চয়ন করুন',
  },
  ta: {
    'nav.home': 'முகப்பு',
    'nav.stories': 'கதைகள்',
    'nav.quizzes': 'வினாடி வினா',
    'nav.profile': 'எனது சுயவிவரம்',
    'hero.title': 'அரேபியன் நைட்ஸ் வினாடி வினா சாகசங்கள்',
    'hero.playQuiz': 'வினாடி வினா விளையாடு',
  },
  te: {
    'nav.home': 'హోమ్',
    'nav.stories': 'కథలు',
    'nav.quizzes': 'క్విజ్‌లు',
    'nav.profile': 'నా ప్రొఫైల్',
    'hero.title': 'అరేబియన్ నైట్స్ క్విజ్ అడ్వెంచర్స్',
    'hero.playQuiz': 'క్విజ్ ఆడండి',
  },
  mr: {
    'nav.home': 'मुख्यपृष्ठ',
    'nav.stories': 'कथा',
    'nav.quizzes': 'क्विझ',
    'nav.profile': 'माझे प्रोफाइल',
    'hero.title': 'अरेबियन नाइट्स क्विझ साहस',
    'hero.playQuiz': 'क्विझ खेळा',
  },
  gu: {
    'nav.home': 'હોમ',
    'nav.stories': 'વાર્તાઓ',
    'nav.quizzes': 'ક્વિઝ',
    'nav.profile': 'મારી પ્રોફાઇલ',
    'hero.title': 'અરેબિયન નાઇટ્સ ક્વિઝ સાહસ',
    'hero.playQuiz': 'ક્વિઝ રમો',
  },
  kn: {
    'nav.home': 'ಮುಖಪುಟ',
    'nav.stories': 'ಕಥೆಗಳು',
    'nav.quizzes': 'ಕ್ವಿಜ್‌ಗಳು',
    'nav.profile': 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    'hero.title': 'ಅರೇಬಿಯನ್ ನೈಟ್ಸ್ ಕ್ವಿಜ್ ಸಾಹಸಗಳು',
    'hero.playQuiz': 'ಕ್ವಿಜ್ ಆಡಿ',
  },
  ml: {
    'nav.home': 'ഹോം',
    'nav.stories': 'കഥകൾ',
    'nav.quizzes': 'ക്വിസുകൾ',
    'nav.profile': 'എന്റെ പ്രൊഫൈൽ',
    'hero.title': 'അറേബ്യൻ നൈറ്റ്സ് ക്വിസ് സാഹസികത',
    'hero.playQuiz': 'ക്വിസ് കളിക്കുക',
  },
  pa: {
    'nav.home': 'ਹੋਮ',
    'nav.stories': 'ਕਹਾਣੀਆਂ',
    'nav.quizzes': 'ਕੁਇਜ਼',
    'nav.profile': 'ਮੇਰਾ ਪ੍ਰੋਫਾਈਲ',
    'hero.title': 'ਅਰੇਬੀਅਨ ਨਾਈਟਸ ਕੁਇਜ਼ ਸਾਹਸ',
    'hero.playQuiz': 'ਕੁਇਜ਼ ਖੇਡੋ',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

export const languageNames: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी (Hindi)',
  bn: 'বাংলা (Bengali)',
  ta: 'தமிழ் (Tamil)',
  te: 'తెలుగు (Telugu)',
  mr: 'मराठी (Marathi)',
  gu: 'ગુજરાતી (Gujarati)',
  kn: 'ಕನ್ನಡ (Kannada)',
  ml: 'മലയാളം (Malayalam)',
  pa: 'ਪੰਜਾਬੀ (Punjabi)',
};
