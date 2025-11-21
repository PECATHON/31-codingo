import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { MagicLamp } from "./MagicLamp";
import { EnhancedSmoke } from "./EnhancedSmoke";
import { useLanguage } from "../contexts/LanguageContext";
import genieImage from "figma:asset/ebbf38da713734cb75c7b13e0f93986e5ef2852f.png";

interface HeroSectionProps {
  isLoggedIn: boolean;
  userName?: string;
  onLoginClick: () => void;
  onSignupClick: () => void;
  onQuizClick?: () => void;
}

export function HeroSection({
  isLoggedIn,
  userName,
  onLoginClick,
  onSignupClick,
  onQuizClick,
}: HeroSectionProps) {
  const { t } = useLanguage();

  const [showGenie, setShowGenie] = useState(false);
  const [lampGlow, setLampGlow] = useState(false);
  const [lampClicked, setLampClicked] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);

  useEffect(() => {
    setTimeout(() => setLampGlow(true), 500);
  }, []);

  const handleLampClick = () => {
    if (!lampClicked) {
      setLampClicked(true);
      setShowSmoke(true);
      setTimeout(() => setShowGenie(true), 1000);
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Title + Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-center z-10 mb-8"
      >
        <motion.h1
          className="text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4 px-4"
          animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{ backgroundSize: "200% 100%" }}
        >
          {t("hero.title")}
        </motion.h1>

        <p className="text-xl md:text-2xl text-purple-200 max-w-3xl mx-auto mb-8 px-4">
          {t("hero.subtitle")}
        </p>

        {/* Buttons (Not Logged In) */}
        {!isLoggedIn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLoginClick}
              className="px-8 py-4 border-2 border-amber-400 text-amber-200 rounded-full hover:bg-amber-400 hover:text-purple-900 transition-all"
            >
              {t("nav.login")}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full text-purple-900 shadow-lg hover:from-amber-600 hover:to-amber-700 transition-all"
            >
              {t("nav.signup")}
            </motion.button>
          </motion.div>
        )}

        {/* Welcome text (Logged In) */}
        {isLoggedIn && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-2xl text-amber-200">
            ✨ {t("nav.welcome")}, {userName || "Adventurer"}! ✨
          </motion.div>
        )}

        {/* Click Lamp Instruction */}
        {!lampClicked && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-8">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl text-amber-200"
            >
              {t("hero.playQuiz")}
            </motion.div>
          </motion.div>
        )}
      </motion.div>

      {/* Animations */}
      <div className="relative flex items-end justify-center h-[500px] md:h-[600px] w-full max-w-4xl">
        {showSmoke && <EnhancedSmoke />}

        {showGenie && (
          <motion.div
            initial={{ y: 150, opacity: 0, scale: 0.3 }}
            animate={{ y: -120, opacity: 1, scale: 1 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="absolute bottom-32 left-1/2 -translate-x-1/2 z-30"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative"
            >
              <img src={genieImage} alt="Genie" className="w-48 h-48" />
            </motion.div>
          </motion.div>
        )}

        {/* Lamp */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
          <MagicLamp isGlowing={lampGlow} onClick={handleLampClick} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-amber-200 text-center">
          <div className="text-sm mb-2">{t("common.loading")}</div>
          <div className="text-2xl">↓</div>
        </motion.div>
      </motion.div>
    </section>
  );
}
