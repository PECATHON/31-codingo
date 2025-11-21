import { motion } from 'motion/react';
import { useState } from 'react';
import { Trophy, Medal, Crown, Filter, Clock, TrendingUp } from 'lucide-react';

interface LeaderboardProps {
  currentUser: string;
  onBack: () => void;
}

type TimeFilter = 'allTime' | 'weekly' | 'daily';
type ThemeFilter = 'all' | 'aladdin' | 'sinbad' | 'alibaba' | 'scheherazade' | 'magic-carpet';

const mockLeaderboardData = [
  { rank: 1, name: 'Aladdin', score: 9500, level: 47, theme: 'aladdin', avatar: '🧞' },
  { rank: 2, name: 'Scheherazade', score: 9200, level: 45, theme: 'scheherazade', avatar: '👑' },
  { rank: 3, name: 'Sinbad', score: 8900, level: 43, theme: 'sinbad', avatar: '⚓' },
  { rank: 4, name: 'Ali Baba', score: 8500, level: 41, theme: 'alibaba', avatar: '🗝' },
  { rank: 5, name: 'Morgiana', score: 8200, level: 39, theme: 'alibaba', avatar: '⚔' },
  { rank: 6, name: 'Jafar', score: 7900, level: 37, theme: 'aladdin', avatar: '🐍' },
  { rank: 7, name: 'Princess', score: 7600, level: 35, theme: 'aladdin', avatar: '👸' },
  { rank: 8, name: 'Genie', score: 7300, level: 33, theme: 'aladdin', avatar: '🧞‍♂' },
  { rank: 9, name: 'Sultan', score: 7000, level: 31, theme: 'scheherazade', avatar: '🤴' },
  { rank: 10, name: 'Merchant', score: 6700, level: 29, theme: 'sinbad', avatar: '🏺' },
];

export function Leaderboard({ currentUser, onBack }: LeaderboardProps) {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('allTime');
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('all');

  const filteredData = mockLeaderboardData.filter(
    (player) => themeFilter === 'all' || player.theme === themeFilter
  );

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="size-8 text-yellow-400 fill-yellow-400" />;
    if (rank === 2) return <Medal className="size-8 text-gray-300" />;
    if (rank === 3) return <Medal className="size-8 text-amber-600" />;
    return <span className="text-2xl text-purple-300">{rank}</span>;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-600 to-amber-600';
    if (rank === 2) return 'from-gray-400 to-gray-600';
    if (rank === 3) return 'from-amber-700 to-orange-700';
    return 'from-purple-800 to-indigo-800';
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4" style={{ cursor: 'default' }}>
      <div className="max-w-6xl mx-auto">
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer"
        >
          Back
        </motion.button>

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Trophy className="size-20 text-amber-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
            Leaderboard
          </h1>
          <p className="text-xl text-purple-200">Top Players in Arabian Nights</p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-center">
          {/* Time Filter */}
          <div className="flex items-center gap-2 bg-purple-900/50 p-2 rounded-xl border-2 border-amber-400/30">
            <Clock className="size-5 text-amber-400 ml-2" />
            <button
              onClick={() => setTimeFilter('allTime')}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                timeFilter === 'allTime'
                  ? 'bg-amber-500 text-purple-900'
                  : 'text-purple-200 hover:bg-purple-800/50'
              }`}
            >
              All Time
            </button>
            <button
              onClick={() => setTimeFilter('weekly')}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                timeFilter === 'weekly'
                  ? 'bg-amber-500 text-purple-900'
                  : 'text-purple-200 hover:bg-purple-800/50'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setTimeFilter('daily')}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                timeFilter === 'daily'
                  ? 'bg-amber-500 text-purple-900'
                  : 'text-purple-200 hover:bg-purple-800/50'
              }`}
            >
              Daily
            </button>
          </div>

          {/* Theme Filter */}
          <div className="flex items-center gap-2 bg-purple-900/50 p-2 rounded-xl border-2 border-amber-400/30">
            <Filter className="size-5 text-amber-400 ml-2" />
            <select
              value={themeFilter}
              onChange={(e) => setThemeFilter(e.target.value as ThemeFilter)}
              className="px-4 py-2 bg-purple-800 text-purple-200 rounded-lg border-none outline-none cursor-pointer hover:bg-purple-700 transition-all"
            >
              <option value="all">All Themes</option>
              <option value="aladdin">Aladdin</option>
              <option value="sinbad">Sinbad</option>
              <option value="alibaba">Ali Baba</option>
              <option value="scheherazade">Scheherazade</option>
              <option value="magic-carpet">Magic Carpet</option>
            </select>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
          {/* 2nd Place */}
          {filteredData[1] && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center pt-12"
            >
              <div className="relative bg-gradient-to-br from-gray-400 to-gray-600 p-6 rounded-2xl border-2 border-gray-300 shadow-2xl">
                <div className="text-6xl mb-2">{filteredData[1].avatar}</div>
                <Medal className="size-12 text-gray-300 mx-auto mb-2" />
                <div className="text-white text-xl mb-1">{filteredData[1].name}</div>
                <div className="text-gray-200 text-lg">{filteredData[1].score}</div>
              </div>
              <div className="h-24 bg-gradient-to-br from-gray-400 to-gray-600 rounded-t-xl mt-4" />
            </motion.div>
          )}

          {/* 1st Place */}
          {filteredData[0] && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative bg-gradient-to-br from-yellow-500 to-amber-600 p-6 rounded-2xl border-2 border-yellow-300 shadow-2xl"
              >
                <div className="text-7xl mb-2">{filteredData[0].avatar}</div>
                <Crown className="size-14 text-yellow-300 mx-auto mb-2 fill-yellow-300" />
                <div className="text-white text-2xl mb-1">{filteredData[0].name}</div>
                <div className="text-yellow-100 text-xl">{filteredData[0].score}</div>
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-yellow-400 opacity-30 blur-xl"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div className="h-36 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-t-xl mt-4" />
            </motion.div>
          )}

          {/* 3rd Place */}
          {filteredData[2] && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center pt-16"
            >
              <div className="relative bg-gradient-to-br from-amber-700 to-orange-700 p-6 rounded-2xl border-2 border-amber-600 shadow-2xl">
                <div className="text-5xl mb-2">{filteredData[2].avatar}</div>
                <Medal className="size-10 text-amber-600 mx-auto mb-2" />
                <div className="text-white text-lg mb-1">{filteredData[2].name}</div>
                <div className="text-amber-200">{filteredData[2].score}</div>
              </div>
              <div className="h-16 bg-gradient-to-br from-amber-700 to-orange-700 rounded-t-xl mt-4" />
            </motion.div>
          )}
        </div>

        {/* Rest of leaderboard */}
        <div className="space-y-3">
          {filteredData.slice(3).map((player, index) => {
            const actualIndex = index + 3;
            const isCurrentUser = player.name === currentUser;

            return (
              <motion.div
                key={player.rank}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + actualIndex * 0.05 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className={`relative bg-gradient-to-br ${getRankColor(
                  player.rank
                )} p-4 rounded-xl border-2 ${
                  isCurrentUser ? 'border-amber-400 ring-2 ring-amber-400/50' : 'border-purple-700'
                } shadow-xl`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 text-center">{getRankIcon(player.rank)}</div>
                    <div className="text-5xl">{player.avatar}</div>
                    <div>
                      <div className="text-white text-xl flex items-center gap-2">
                        {player.name}
                        {isCurrentUser && <span className="text-amber-400">(You)</span>}
                      </div>
                      <div className="text-purple-300 text-sm">Level {player.level}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl text-amber-400">{player.score}</div>
                    <div className="text-purple-300 text-sm flex items-center gap-1">
                      <TrendingUp className="size-4" />
                      Points
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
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