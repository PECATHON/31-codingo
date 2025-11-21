import { motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Sparkles, Mail, Lock } from "lucide-react";
import { AnimatedAuthBackground } from "./AnimatedAuthBackground";
import { useAuth } from "../contexts/AuthContext";

interface LoginPageProps {
  onBack: () => void;
  onSwitchToSignup: () => void;
  onLogin: (name: string) => void;
}

export function LoginPage({ onLogin, onBack, onSwitchToSignup }: LoginPageProps) {
  const { loginWithEmail } = useAuth(); // ✅ FIXED

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: loginError, user } = await loginWithEmail(email, password);

    setLoading(false);

    if (loginError) {
      setError(loginError);
      return;
    }

    if (user) {
      const displayName =
        user.user_metadata?.name ||
        user.email?.split("@")[0] ||
        "Explorer";

      onLogin(displayName);
    }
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
          className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 
                     rounded-full text-amber-200 mb-8 cursor-pointer"
        >
          <ArrowLeft className="size-5" />
          Back to Home
        </motion.button>

        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-3xl blur-2xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div className="relative bg-gradient-to-br from-purple-900/95 via-indigo-900/95 to-purple-900/95 
                        p-8 md:p-10 rounded-3xl border-2 border-amber-400/50 shadow-2xl backdrop-blur-xl">

          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <Sparkles className="size-16 text-amber-400" />
            </motion.div>

            <h2 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r 
                           from-amber-200 via-amber-400 to-amber-200 mb-2">
              Welcome Back
            </h2>
            <p className="text-purple-200">Continue your magical journey</p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <InputField
              label="Email"
              icon={<Mail className="size-5" />}
              value={email}
              setValue={setEmail}
              type="email"
              placeholder="your@email.com"
              delay={0.3}
            />

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-amber-200 mb-2 flex items-center gap-2">
                <Lock className="size-5" /> Password
              </label>

              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-5 py-4 rounded-xl bg-purple-800/50 border-2 
                             border-amber-400/30 text-white placeholder:text-purple-300 
                             focus:border-amber-400 transition-all"
                />

                <button
                  type="button"
                  className="absolute right-3 top-3 text-amber-400"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </motion.div>

            {/* Error */}
            {error && (
              <p className="text-red-400 text-center text-sm font-semibold">{error}</p>
            )}

            {/* Login button */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 
                         rounded-xl text-purple-900 text-xl shadow-amber-500/50 
                         shadow-2xl transition-all"
            >
              {loading ? "Authenticating..." : "Enter the Realm"}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-purple-500/30" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-purple-900 px-4 text-purple-300 text-sm">or</span>
            </div>
          </div>

          {/* Signup Link */}
          <div className="text-center text-purple-200">
            New to Arabian Nights?{" "}
            <button
              onClick={onSwitchToSignup}
              className="text-amber-300 underline hover:text-amber-200"
            >
              Begin your adventure
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

/* Reusable Input Field */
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
        placeholder={placeholder}
        required
        className="w-full px-5 py-4 rounded-xl bg-purple-800/50 border-2 
                   border-amber-400/30 text-white placeholder:text-purple-300 
                   focus:border-amber-400 transition-all"
      />
    </motion.div>
  );
}
