import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Users, Copy, Check, Play, Settings } from 'lucide-react';

interface DuelRoomProps {
  userName: string;
  onStartGame: (roomCode: string, isHost: boolean, questionCount: number) => void;
  onBack: () => void;
}

export function DuelRoom({ userName, onStartGame, onBack }: DuelRoomProps) {
  const [mode, setMode] = useState<'select' | 'create' | 'join'>('select');
  const [roomCode, setRoomCode] = useState('');
  const [maxPlayers, setMaxPlayers] = useState(2);
  const [questionCount, setQuestionCount] = useState(10);
  const [generatedCode, setGeneratedCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [players, setPlayers] = useState<string[]>([userName]);
  const [joinCode, setJoinCode] = useState('');
  const [roomNotFound, setRoomNotFound] = useState(false);

  const generateRoomCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setGeneratedCode(code);
    setRoomCode(code);
  };

  const handleCreateRoom = () => {
    if (maxPlayers < 2 || maxPlayers > 10) {
      alert('Please select between 2-10 players');
      return;
    }
    generateRoomCode();
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoinRoom = () => {
    if (joinCode.length !== 6) {
      alert('Please enter a valid 6-character room code');
      return;
    }
    
    // Simulate room validation
    const validCodes = ['TEST12', 'DEMO99']; // In real app, check with backend
    if (!validCodes.includes(joinCode.toUpperCase())) {
      setRoomNotFound(true);
      setTimeout(() => setRoomNotFound(false), 3000);
      return;
    }
    
    // Simulate joining
    setPlayers([userName, 'Player 2']);
    setMode('create'); // Show waiting room
    setGeneratedCode(joinCode);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4" style={{ cursor: 'default' }}>
      <div className="max-w-4xl mx-auto">
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer"
        >
          Back
        </motion.button>

        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Users className="size-16 text-amber-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
            Duel Mode
          </h1>
          <p className="text-xl text-purple-200">Compete with friends in real-time!</p>
        </div>

        <AnimatePresence mode="wait">
          {/* Mode Selection */}
          {mode === 'select' && !generatedCode && (
            <motion.div
              key="select"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Create Room */}
              <motion.button
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('create')}
                className="relative bg-gradient-to-br from-purple-600 to-pink-600 p-12 rounded-3xl border-2 border-white/30 shadow-2xl cursor-pointer group"
              >
                <Settings className="size-20 text-white mx-auto mb-4" />
                <h2 className="text-3xl text-white mb-2">Create Room</h2>
                <p className="text-white/80">Set up a new game and invite friends</p>
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.button>

              {/* Join Room */}
              <motion.button
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('join')}
                className="relative bg-gradient-to-br from-blue-600 to-cyan-600 p-12 rounded-3xl border-2 border-white/30 shadow-2xl cursor-pointer group"
              >
                <Users className="size-20 text-white mx-auto mb-4" />
                <h2 className="text-3xl text-white mb-2">Join Room</h2>
                <p className="text-white/80">Enter a room code to join friends</p>
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.button>
            </motion.div>
          )}

          {/* Create Room Settings */}
          {mode === 'create' && !generatedCode && (
            <motion.div
              key="create"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-8 md:p-12 rounded-3xl border-2 border-amber-400/50 shadow-2xl"
            >
              <h2 className="text-3xl text-amber-200 mb-8 text-center">Room Settings</h2>

              <div className="space-y-6">
                {/* Max Players */}
                <div>
                  <label className="block text-purple-200 mb-3 text-lg">
                    Maximum Players (2-10)
                  </label>
                  <input
                    type="number"
                    min="2"
                    max="10"
                    value={maxPlayers}
                    onChange={(e) => setMaxPlayers(parseInt(e.target.value) || 2)}
                    className="w-full px-6 py-4 bg-purple-800/50 border-2 border-amber-400/30 rounded-xl text-white text-xl focus:border-amber-400 focus:outline-none cursor-text"
                  />
                </div>

                {/* Question Count */}
                <div>
                  <label className="block text-purple-200 mb-3 text-lg">
                    Number of Questions (5-20)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="20"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(parseInt(e.target.value) || 10)}
                    className="w-full px-6 py-4 bg-purple-800/50 border-2 border-amber-400/30 rounded-xl text-white text-xl focus:border-amber-400 focus:outline-none cursor-text"
                  />
                </div>

                {/* Room Name */}
                <div>
                  <label className="block text-purple-200 mb-3 text-lg">
                    Room Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Enter room name..."
                    className="w-full px-6 py-4 bg-purple-800/50 border-2 border-amber-400/30 rounded-xl text-white text-xl focus:border-amber-400 focus:outline-none cursor-text"
                  />
                </div>

                {/* Create Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCreateRoom}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-xl text-purple-900 text-xl shadow-2xl transition-all cursor-pointer"
                >
                  Create Room
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Join Room */}
          {mode === 'join' && !generatedCode && (
            <motion.div
              key="join"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-8 md:p-12 rounded-3xl border-2 border-amber-400/50 shadow-2xl"
            >
              <h2 className="text-3xl text-amber-200 mb-8 text-center">Join Room</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-purple-200 mb-3 text-lg">
                    Enter Room Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    placeholder="ABC123"
                    className="w-full px-6 py-4 bg-purple-800/50 border-2 border-amber-400/30 rounded-xl text-white text-3xl text-center font-mono tracking-widest focus:border-amber-400 focus:outline-none cursor-text uppercase"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleJoinRoom}
                  disabled={joinCode.length !== 6}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-xl text-purple-900 text-xl shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  Join Room
                </motion.button>

                {roomNotFound && (
                  <p className="text-center text-red-500 text-sm mt-4">
                    Room not found. Please try again.
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* Waiting Room */}
          {generatedCode && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-8 md:p-12 rounded-3xl border-2 border-amber-400/50 shadow-2xl"
            >
              <h2 className="text-3xl text-amber-200 mb-8 text-center">Waiting Room</h2>

              {/* Room Code Display */}
              <div className="mb-8 text-center">
                <p className="text-purple-200 mb-3">Room Code:</p>
                <div className="flex items-center justify-center gap-4">
                  <div className="px-8 py-4 bg-purple-800 rounded-xl border-2 border-amber-400/50">
                    <span className="text-5xl text-amber-400 font-mono tracking-widest">
                      {generatedCode}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCopyCode}
                    className="p-4 bg-amber-500 hover:bg-amber-600 rounded-xl transition-all cursor-pointer"
                  >
                    {copied ? (
                      <Check className="size-6 text-purple-900" />
                    ) : (
                      <Copy className="size-6 text-purple-900" />
                    )}
                  </motion.button>
                </div>
                <p className="text-purple-300 text-sm mt-3">
                  Share this code with your friends!
                </p>
              </div>

              {/* Players List */}
              <div className="mb-8">
                <h3 className="text-xl text-purple-200 mb-4">
                  Players ({players.length}/{maxPlayers})
                </h3>
                <div className="space-y-3">
                  {players.map((player, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 bg-purple-800/50 p-4 rounded-xl border-2 border-amber-400/30"
                    >
                      <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-2xl">
                        {index === 0 ? '👑' : '👤'}
                      </div>
                      <div>
                        <div className="text-white text-lg">{player}</div>
                        <div className="text-purple-300 text-sm">
                          {index === 0 ? 'Host' : 'Player'}
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Empty slots */}
                  {[...Array(maxPlayers - players.length)].map((_, index) => (
                    <motion.div
                      key={`empty-${index}`}
                      className="flex items-center gap-4 bg-purple-800/30 p-4 rounded-xl border-2 border-dashed border-amber-400/20"
                    >
                      <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center">
                        <Users className="size-6 text-purple-400" />
                      </div>
                      <div className="text-purple-400">Waiting for player...</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Start Game Button (Host only) */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onStartGame(generatedCode, true, questionCount)}
                disabled={players.length < 2}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-xl text-purple-900 text-xl shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-3"
              >
                <Play className="size-6" />
                Start Game
              </motion.button>

              {players.length < 2 && (
                <p className="text-center text-purple-300 text-sm mt-4">
                  Waiting for at least 2 players to start...
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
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