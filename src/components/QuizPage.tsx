// src/components/QuizPage.tsx
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ArrowLeft, Trophy, Sparkles, Check, X as XIcon, Clock, Zap } from "lucide-react";
import { BetterGenie } from "./BetterGenie";
import { MiniLamp } from "./MiniLamp";
import { SandParticles } from "./SandParticles";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../contexts/AuthContext";

interface QuizPageProps {
  userName: string;
  onBack: () => void;
  theme: string;
  difficulty: string;
  mode: string;
  questionCount: number;
}

/* -------------------------
   Your full 20 questions
   (kept exactly as you provided)
   ------------------------- */
const allQuestions = [
  {
    id: 1,
    question: 'What magical words open the cave in Ali Baba and the Forty Thieves?',
    options: ['Abracadabra', 'Open Sesame', 'Hocus Pocus', 'Alakazam'],
    correctAnswer: 1,
    explanation: 'The famous phrase "Open Sesame" opens the cave filled with treasures stolen by the forty thieves!'
  },
  {
    id: 2,
    question: 'How many voyages did Sinbad the Sailor make?',
    options: ['Five', 'Seven', 'Ten', 'Twelve'],
    correctAnswer: 1,
    explanation: 'Sinbad embarked on seven extraordinary voyages, each filled with incredible adventures and dangers!'
  },
  {
    id: 3,
    question: 'What did Aladdin find in the magical cave?',
    options: ['A magic carpet', 'A golden crown', 'An oil lamp', 'A treasure chest'],
    correctAnswer: 2,
    explanation: 'Aladdin discovered a special oil lamp that contained a powerful genie!'
  },
  {
    id: 4,
    question: 'For how many nights did Scheherazade tell stories to the king?',
    options: ['One hundred', 'Five hundred', 'One thousand and one', 'Two thousand'],
    correctAnswer: 2,
    explanation: 'Scheherazade told captivating stories for 1,001 nights, saving her life and winning the king\'s heart!'
  },
  {
    id: 5,
    question: 'What creature did Sinbad encounter that was mistaken for an island?',
    options: ['A whale', 'A giant turtle', 'A giant fish', 'A sea serpent'],
    correctAnswer: 2,
    explanation: 'Sinbad and his crew landed on what they thought was an island, but it was actually a giant fish!'
  },
  {
    id: 6,
    question: 'Who was the evil sorcerer in Aladdin\'s story?',
    options: ['Jafar', 'Morgana', 'Maleficent', 'Kassim'],
    correctAnswer: 0,
    explanation: 'Jafar was the evil sorcerer who tricked Aladdin into entering the cave!'
  },
  {
    id: 7,
    question: 'What was the name of Ali Baba\'s brother?',
    options: ['Hassan', 'Kassim', 'Ahmed', 'Omar'],
    correctAnswer: 1,
    explanation: 'Kassim was Ali Baba\'s greedy brother who tried to steal treasures from the cave!'
  },
  {
    id: 8,
    question: 'What did the genie grant Aladdin?',
    options: ['One wish', 'Three wishes', 'Five wishes', 'Unlimited wishes'],
    correctAnswer: 1,
    explanation: 'The genie granted Aladdin three wishes, as is traditional in Arabian tales!'
  },
  {
    id: 9,
    question: 'What was Sinbad\'s profession?',
    options: ['Prince', 'Sailor', 'Merchant', 'Soldier'],
    correctAnswer: 1,
    explanation: 'Sinbad was a legendary sailor who embarked on incredible sea voyages!'
  },
  {
    id: 10,
    question: 'How did Scheherazade survive?',
    options: ['By fighting', 'By escaping', 'By telling stories', 'By magic'],
    correctAnswer: 2,
    explanation: 'Scheherazade survived by telling captivating stories that kept the king wanting to hear more!'
  },
  {
    id: 11,
    question: 'What color was the genie in Aladdin\'s lamp?',
    options: ['Red', 'Green', 'Blue', 'Purple'],
    correctAnswer: 2,
    explanation: 'The genie from Aladdin\'s lamp is traditionally depicted as blue!'
  },
  {
    id: 12,
    question: 'What did Ali Baba do for a living?',
    options: ['Merchant', 'Farmer', 'Woodcutter', 'Fisherman'],
    correctAnswer: 2,
    explanation: 'Ali Baba was a poor woodcutter who discovered the thieves\' treasure!'
  },
  {
    id: 13,
    question: 'What was the magic carpet made of?',
    options: ['Silk', 'Cotton', 'Wool', 'Gold threads'],
    correctAnswer: 0,
    explanation: 'The magic carpet was typically described as being made of the finest silk!'
  },
  {
    id: 14,
    question: 'Who helped Ali Baba defeat the thieves?',
    options: ['His wife', 'His son', 'Morgiana', 'A genie'],
    correctAnswer: 2,
    explanation: 'Morgiana, the clever slave girl, helped Ali Baba outwit the forty thieves!'
  },
  {
    id: 15,
    question: 'What island did Sinbad encounter diamonds on?',
    options: ['The first', 'The second', 'The third', 'The fifth'],
    correctAnswer: 1,
    explanation: 'On his second voyage, Sinbad discovered the Valley of Diamonds!'
  },
  {
    id: 16,
    question: 'What was Princess Jasmine\'s pet tiger named?',
    options: ['Raja', 'Shere Khan', 'Leo', 'Sultan'],
    correctAnswer: 0,
    explanation: 'Princess Jasmine\'s loyal pet tiger was named Raja!'
  },
  {
    id: 17,
    question: 'How many thieves were in Ali Baba\'s tale?',
    options: ['Twenty', 'Thirty', 'Forty', 'Fifty'],
    correctAnswer: 2,
    explanation: 'There were forty thieves in the famous tale of Ali Baba and the Forty Thieves!'
  },
  {
    id: 18,
    question: 'What did Scheherazade\'s father do?',
    options: ['King', 'Vizier', 'Merchant', 'General'],
    correctAnswer: 1,
    explanation: 'Scheherazade was the daughter of the king\'s vizier!'
  },
  {
    id: 19,
    question: 'What bird helped Sinbad escape from an island?',
    options: ['Eagle', 'Roc', 'Phoenix', 'Falcon'],
    correctAnswer: 1,
    explanation: 'The mythical Roc, a giant bird, helped Sinbad escape from various dangers!'
  },
  {
    id: 20,
    question: 'What city is often associated with Arabian Nights?',
    options: ['Cairo', 'Baghdad', 'Damascus', 'Jerusalem'],
    correctAnswer: 1,
    explanation: 'Baghdad, the capital of the Abbasid Caliphate, is the main setting for many Arabian Nights tales!'
  },
];

export function QuizPage({
  userName, onBack, theme, difficulty, mode, questionCount
}: QuizPageProps) {

  const { user } = useAuth();

  // keep state variable names and logic close to your original
  const [questions] = useState(allQuestions.slice(0, Math.max(1, questionCount)));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // for rush
  const [isTimeWarning, setIsTimeWarning] = useState(false);

  const isRushMode = mode === 'rush';
  const isPracticeMode = mode === 'practice';

  // guard: if questions empty, avoid crash
  const question = questions[currentQuestion] ?? null;

  /* TIMER - uses setTimeout to avoid interval issues */
  useEffect(() => {
    if (!isRushMode || quizCompleted || showResult) return;

    if (timeLeft <= 0) {
      // time ended: emulate skipping or mark incorrect and move next
      // keep behavior: move to next question
      handleNext();
      return;
    }

    if (timeLeft <= 15) setIsTimeWarning(true);

    const t = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, isRushMode, quizCompleted, showResult]);

  /* SELECT ANSWER */
  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null || !question) return;

    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === question.correctAnswer;
    setAnsweredCorrectly(isCorrect);

    if (isCorrect) {
      setScore((s) => s + 1);
    }

    // show result for this question
    setShowResult(true);
  };

  /* SAVE QUIZ to Supabase safely */
  const saveQuizToSupabase = async (finalScore: number) => {
    if (!user) {
      console.warn("No user - skipping saveQuizToSupabase");
      return;
    }

    try {
      // Insert quiz record
      const { data: inserted, error: insertError } = await supabase
        .from("quiz_history")
        .insert({
          user_id: user.id,
          score: finalScore,
          total_questions: questions.length,
          mode,
          difficulty,
          theme,
          created_at: new Date().toISOString(),
        });

      if (insertError) {
        console.error("Error inserting quiz_history:", insertError);
      } else {
        console.log("Inserted quiz_history:", inserted);
      }

      // Upsert or update user_stats: increment quizzes_played
      const { data: statsData, error: statsError } = await supabase
        .from("user_stats")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (statsError && statsError.code !== "PGRST116") {
        // if other error, log
        console.warn("user_stats select error (may be no row, which is okay):", statsError.message || statsError);
      }

      if (!statsData) {
        // insert
        const { error: insertStatsErr } = await supabase.from("user_stats").insert({
          user_id: user.id,
          quizzes_played: 1,
        });
        if (insertStatsErr) console.error("insert user_stats error:", insertStatsErr);
      } else {
        // update
        const { error: updateStatsErr } = await supabase.from("user_stats").update({
          quizzes_played: (statsData.quizzes_played ?? 0) + 1,
        }).eq("user_id", user.id);
        if (updateStatsErr) console.error("update user_stats error:", updateStatsErr);
      }
    } catch (err) {
      console.error("saveQuizToSupabase exception:", err);
    }
  };

  /* NEXT BUTTON */
  const handleNext = async () => {
    // If still within questions -> go to next question
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((c) => c + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setAnsweredCorrectly(false);

      if (isRushMode) {
        setTimeLeft(30);
        setIsTimeWarning(false);
      }
      return;
    }

    // finished quiz
    setQuizCompleted(true);

    // final score is in state 'score' (we updated it when answering)
    const finalScore = score;

    await saveQuizToSupabase(finalScore);
  };

  /* RESTART */
  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
    setAnsweredCorrectly(false);
    setTimeLeft(30);
    setIsTimeWarning(false);
  };

  /* --- RENDER --- */
  // if question undefined (shouldn't happen) show fallback
  if (!question && !quizCompleted) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center">
        <p className="text-white text-2xl">Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative" style={{ cursor: 'default' }}>
      <SandParticles />

      <AnimatePresence>
        {isRushMode && isTimeWarning && !quizCompleted && !showResult && (
          <>
            <motion.div
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              exit={{ y: -100 }}
              className="fixed top-20 left-0 right-0 h-16 bg-red-600/90 backdrop-blur-sm z-40 flex items-center justify-center border-b-4 border-red-400"
            >
              <div className="flex items-center gap-3 text-white text-xl">
                <Zap className="size-8 text-yellow-300" />
                TIME RUNNING OUT!
                <Zap className="size-8 text-yellow-300" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MiniLamp & Genie */}
      <motion.div initial={{ x: 200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5, type: "spring" }} className="fixed right-8 top-24 hidden xl:block z-10">
        <MiniLamp />
      </motion.div>

      <motion.div initial={{ x: -200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, type: "spring" }} className="fixed left-4 top-1/2 -translate-y-1/2 hidden lg:block z-10">
        <BetterGenie size="small" />
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <motion.button onClick={onBack} whileHover={{ scale: 1.05, x: -5 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 mb-8 cursor-pointer">
            <ArrowLeft className="size-5" /> Back
          </motion.button>

          <div className="text-center">
            <motion.div animate={{ rotate: [0, 10, -10, 10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="inline-block mb-4">
              <Trophy className="size-16 text-amber-400" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
              {mode === 'rush' ? 'Rush Mode ⚡' : mode === 'practice' ? 'Practice Mode 🧠' : mode === 'online' ? 'Duel Mode 👥' : 'Quiz Challenge'}
            </h1>
            <p className="text-xl md:text-2xl text-purple-200">{userName}, show your knowledge!</p>

            {isRushMode && !quizCompleted && (
              <motion.div className={`mt-6 inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 ${isTimeWarning ? 'bg-red-600/90 border-red-400 animate-pulse' : 'bg-purple-800/50 border-amber-400/30'}`} transition={{ duration: 1, repeat: Infinity }}>
                <Clock className={`size-8 ${isTimeWarning ? 'text-white' : 'text-amber-400'}`} />
                <span className={`text-4xl ${isTimeWarning ? 'text-white' : 'text-amber-200'}`}>
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </span>
                {isTimeWarning && <Zap className="size-8 text-yellow-300 animate-bounce" />}
              </motion.div>
            )}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!quizCompleted ? (
            <motion.div key={currentQuestion} initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="relative">
              <div className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-8 md:p-12 rounded-3xl border-2 border-amber-400/50 shadow-2xl backdrop-blur-xl">
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-amber-200">Question {currentQuestion + 1} of {questions.length}</span>
                    <span className="text-amber-200">Score: {score}/{questions.length}</span>
                  </div>
                  <div className="h-3 bg-purple-800 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-amber-500 to-amber-600" initial={{ width: 0 }} animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} transition={{ duration: 0.5 }} />
                  </div>
                </div>

                {/* Question */}
                <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-2xl md:text-3xl text-white mb-8">
                  {question?.question}
                </motion.h2>

                {/* Options */}
                <div className="space-y-4 mb-8">
                  {question?.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === question.correctAnswer;
                    const showCorrect = showResult && isCorrect;
                    const showIncorrect = showResult && isSelected && !isCorrect;

                    return (
                      <motion.button
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={selectedAnswer !== null}
                        whileHover={selectedAnswer === null ? { scale: 1.02, x: 10 } : {}}
                        whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                        className={`w-full p-5 rounded-xl text-left transition-all flex items-center justify-between group ${
                          showCorrect
                            ? 'bg-emerald-600 border-2 border-emerald-400'
                            : showIncorrect
                            ? 'bg-red-600 border-2 border-red-400'
                            : isSelected
                            ? 'bg-purple-700 border-2 border-amber-400'
                            : 'bg-purple-800/50 border-2 border-amber-400/30 hover:bg-purple-700/50 hover:border-amber-400/60'
                        } ${selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <span className="text-white text-lg">{option}</span>
                        {showCorrect && <Check className="size-6 text-white" />}
                        {showIncorrect && <XIcon className="size-6 text-white" />}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Explanation */}
                <AnimatePresence>
                  {showResult && !isPracticeMode && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mb-6 p-6 bg-purple-800/50 border-2 border-cyan-400/30 rounded-xl">
                      <p className="text-cyan-200 text-lg">{question?.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Next */}
                {showResult && (
                  <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleNext} className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-xl text-purple-900 text-xl shadow-2xl transition-all cursor-pointer">
                    {currentQuestion < questions.length - 1 ? 'Next Question →' : 'View Results 🏆'}
                  </motion.button>
                )}

                {/* Floating sparkles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div key={i} className="absolute w-1 h-1 bg-amber-300 rounded-full pointer-events-none" style={{ top: `${20 + Math.random() * 60}%`, left: `${10 + Math.random() * 80}%` }} animate={{ y: [0, -30, 0], opacity: [0, 1, 0], scale: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="relative">
              <div className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-8 md:p-12 rounded-3xl border-2 border-amber-400/50 shadow-2xl backdrop-blur-xl text-center">
                <motion.div animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: 2 }} className="inline-block mb-6">
                  <Trophy className="size-32 text-amber-400" />
                </motion.div>

                <h2 className="text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-6">Quiz Complete!</h2>

                <div className="mb-8">
                  <p className="text-2xl text-purple-200 mb-4">Great job, {userName}!</p>
                  <div className="text-6xl text-amber-400 mb-4">{score}/{questions.length}</div>
                  <p className="text-xl text-purple-200">
                    {score === questions.length
                      ? '🎉 Perfect score! You are a true Arabian Nights expert!'
                      : score >= questions.length * 0.7
                      ? '⭐ Excellent! You know these tales well!'
                      : score >= questions.length * 0.5
                      ? '👍 Good effort! Keep exploring the stories!'
                      : '📚 Keep reading! There\'s so much more to discover!'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleRestart} className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-xl text-purple-900 text-xl shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                    <Sparkles className="size-6" /> Try Again
                  </motion.button>

                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBack} className="px-8 py-4 border-2 border-amber-400 text-amber-200 rounded-xl hover:bg-amber-400 hover:text-purple-900 transition-all text-xl cursor-pointer">
                    Back to Home
                  </motion.button>
                </div>

                {[...Array(20)].map((_, i) => (
                  <motion.div key={i} className="absolute w-2 h-2 bg-amber-300 rounded-full pointer-events-none" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }} animate={{ y: [0, -50, -100], opacity: [0, 1, 0], scale: [0, 1.5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.1, ease: "easeOut" }} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
