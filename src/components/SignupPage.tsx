import { motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, User, Mail, Lock, Sparkles, Eye, EyeOff } from "lucide-react";
import { AnimatedAuthBackground } from "./AnimatedAuthBackground";
import { useAuth } from "../contexts/AuthContext";

interface SignupPageProps {
  onSignup: (name: string) => void;
  onBack: () => void;
  onSwitchToLogin: () => void;
}

export function SignupPage({ onSignup, onBack, onSwitchToLogin }: SignupPageProps) {
  const { signupWithEmail } = useAuth();   // ✅ FIXED

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // ✅ FIXED FUNCTION CALL
    const { user, error: signupError } = await signupWithEmail(email, password, { name });

    setLoading(false);

    if (signupError) {
      setError(signupError);
      return;
    }

    alert("Account created successfully! Please login.");
    onSwitchToLogin();
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center relative">
      <AnimatedAuthBackground />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 
                     border-amber-400/30 rounded-full text-amber-200 mb-8 cursor-pointer"
        >
          <ArrowLeft className="size-5" />
          Back to Home
        </motion.button>

        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-cyan-600/20 to-purple-600/20 rounded-3xl blur-2xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <div className="relative bg-gradient-to-br from-indigo-900/95 via-purple-900/95 
                        to-indigo-900/95 p-8 md:p-10 rounded-3xl border-2 border-amber-400/50 
                        shadow-2xl backdrop-blur-xl">

          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <Sparkles className="size-16 text-amber-400" />
            </motion.div>

            <h2 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r 
                           from-amber-200 via-amber-400 to-amber-200 mb-2">
              Join the Adventure
            </h2>
            <p className="text-purple-200">Begin your tale of wonder</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="Name"
              icon={<User className="size-5" />}
              value={name}
              setValue={setName}
              placeholder="Enter your name"
              delay={0.3}
            />

            <InputField
              label="Email"
              icon={<Mail className="size-5" />}
              value={email}
              setValue={setEmail}
              type="email"
              placeholder="your@email.com"
              delay={0.4}
            />

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label className="block text-amber-200 mb-2 flex items-center gap-2">
                <Lock className="size-5" /> Password
              </label>

              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Create a strong password"
                  className="w-full px-5 py-4 rounded-xl bg-indigo-800/50 border-2 
                             border-amber-400/30 text-white placeholder:text-purple-300 
                             focus:border-amber-400 transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-amber-400"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </motion.div>

            {error && (
              <p className="text-red-400 text-center font-semibold">{error}</p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-teal-500 
                         rounded-xl text-white text-xl shadow-cyan-500/50 
                         shadow-2xl transition-all"
            >
              {loading ? "Creating your account..." : "Start Your Journey"}
            </motion.button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-purple-500/30" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-indigo-900 px-4 text-purple-300 text-sm">or</span>
            </div>
          </div>

          <p className="text-center text-purple-200">
            Already have an account?{" "}
            <button onClick={onSwitchToLogin} className="text-amber-300 underline">
              Login here
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function InputField({ label, icon, value, setValue, placeholder, delay, type = "text" }: any) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}>
      <label className="block text-amber-200 mb-2 flex items-center gap-2">
        {icon} {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
        placeholder={placeholder}
        className="w-full px-5 py-4 rounded-xl bg-indigo-800/50 border-2 
                   border-amber-400/30 text-white placeholder:text-purple-300 
                   focus:border-amber-400 transition-all"
      />
    </motion.div>
  );
}
