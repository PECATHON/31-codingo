import { motion } from "motion/react";
import { Calendar, Trophy, Clock, Target, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../contexts/AuthContext";

interface GameHistoryProps {
  onBack: () => void;
  onReviewGame: (gameId: number) => void;
}

export function GameHistory({ onBack, onReviewGame }: GameHistoryProps) {
  const { user } = useAuth();
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch from Supabase
  useEffect(() => {
    if (!user) return;

    const loadHistory = async () => {
      const { data, error } = await supabase
        .from("quiz_history")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setGames(data);
      }

      setLoading(false);
    };

    loadHistory();
  }, [user]);

  const getModeColor = (mode: string) => {
    switch (mode.toLowerCase()) {
      case "rush":
        return "from-red-600 to-orange-600";
      case "duel":
        return "from-purple-600 to-pink-600";
      case "practice":
        return "from-green-600 to-emerald-600";
      default:
        return "from-blue-600 to-cyan-600";
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return "text-green-400";
    if (accuracy >= 70) return "text-yellow-400";
    return "text-red-400";
  };

  if (loading) {
    return <p className="text-center text-white mt-20 text-2xl">Loading history...</p>;
  }

  if (!user) {
    return <p className="text-center text-white mt-20 text-2xl">Please login to view history.</p>;
  }

  if (games.length === 0) {
    return (
      <div className="text-center text-white mt-20">
        <h2 className="text-4xl mb-4">No Games Played Yet</h2>
        <p className="text-purple-300">Play a quiz and your history will appear here.</p>
      </div>
    );
  }

  // Calculate Stats
  const totalGames = games.length;
  const avgAccuracy = Math.round(
    games.reduce((sum, g) => sum + g.score / g.total_questions, 0) / totalGames * 100
  );
  const totalXP = games.reduce((sum, g) => sum + g.score * 10, 0); // Example XP logic
  const totalTime = totalGames * 2; // Placeholder until you track time

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 mb-8 cursor-pointer"
        >
          Back
        </motion.button>

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Calendar className="size-16 text-amber-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
            Game History
          </h1>
          <p className="text-xl text-purple-200">Review your past adventures</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <motion.div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-6 rounded-xl border-2 border-amber-400/50">
            <Trophy className="size-10 text-amber-400 mb-2" />
            <div className="text-3xl text-white">{totalGames}</div>
            <div className="text-purple-300">Games Played</div>
          </motion.div>

          <motion.div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-6 rounded-xl border-2 border-amber-400/50">
            <Target className="size-10 text-green-400 mb-2" />
            <div className="text-3xl text-white">{avgAccuracy}%</div>
            <div className="text-purple-300">Avg Accuracy</div>
          </motion.div>

          <motion.div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-6 rounded-xl border-2 border-amber-400/50">
            <TrendingUp className="size-10 text-cyan-400 mb-2" />
            <div className="text-3xl text-white">{totalXP}</div>
            <div className="text-purple-300">Total XP</div>
          </motion.div>

          <motion.div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-6 rounded-xl border-2 border-amber-400/50">
            <Clock className="size-10 text-orange-400 mb-2" />
            <div className="text-3xl text-white">{totalTime} min</div>
            <div className="text-purple-300">Time Played</div>
          </motion.div>
        </div>

        {/* Game List */}
        <div className="space-y-4">
          {games.map((game, index) => {
            const accuracy = Math.round((game.score / game.total_questions) * 100);

            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                onClick={() => onReviewGame(game.id)}
                className={`bg-gradient-to-br ${getModeColor(
                  game.mode
                )} p-6 rounded-2xl border-2 border-white/30 cursor-pointer`}
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  <div>
                    <p className="flex items-center gap-2 text-white/80 text-sm">
                      <Calendar className="size-4" />
                      {new Date(game.created_at).toLocaleDateString()}
                    </p>
                    <p className="text-white text-xl">{game.theme}</p>
                    <p className="text-white/80 text-sm">{game.difficulty} • {game.mode}</p>
                  </div>

                  <div className="text-center text-white">
                    <p className="text-sm text-white/80">Score</p>
                    <p className="text-3xl">{game.score}/{game.total_questions}</p>
                  </div>

                  <div className="text-center text-white">
                    <p className="text-sm text-white/80">Accuracy</p>
                    <p className={`text-3xl ${getAccuracyColor(accuracy)}`}>
                      {accuracy}%
                    </p>
                  </div>

                  <div className="text-center text-yellow-300">
                    <p className="text-sm text-white/80">XP</p>
                    <p className="text-2xl">+{game.score * 10}</p>
                  </div>

                  <div className="text-center text-white">
                    <p className="text-sm text-white/80">Time</p>
                    <p className="text-xl">N/A</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
