import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

/* ─── EDITABLE TEXT ─── */
const QUESTION = "Ma cherie, accepterais-tu d’être ma Valentine ? 💘";
const YES_TEXT = "Bien sûr 😄";
const NO_TEXT = "Hmm… 😅";
const YES_RESPONSE_TITLE = "Happy Valentine's Day Ifé Mi! 💕";
const YES_RESPONSE_MESSAGE =
  "Une soirée remplie de surprises et de moments magiques nous attends. Celebrons ensemble notre amour! 🌹✨";





/* ────────────────────── */

const QuestionSection = () => {
  const [answered, setAnswered] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);

  const fireConfetti = useCallback(() => {
    const duration = 4000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#e8457e", "#f7a8c4", "#ffd700", "#ff6b9d"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#e8457e", "#f7a8c4", "#ffd700", "#ff6b9d"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const handleYes = () => {
    setAnswered(true);
    fireConfetti();
  };

  const handleNoHover = () => {
    const x = (Math.random() - 0.5) * 250;
    const y = (Math.random() - 0.5) * 200;
    setNoPos({ x, y });
    setNoScale((s) => Math.max(s * 0.85, 0.3));
  };

  if (answered) {
    return (
      <section className="relative flex min-h-screen items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mb-6 text-7xl md:text-8xl"
          >
            💖
          </motion.div>

          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            {YES_RESPONSE_TITLE}
          </h2>

          <p className="mx-auto max-w-md text-xl text-muted-foreground">
            {YES_RESPONSE_MESSAGE}
          </p>

          {/* Extra floating hearts */}
          {[...Array(8)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl md:text-3xl"
              initial={{
                x: (Math.random() - 0.5) * 600,
                y: (Math.random() - 0.5) * 600,
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.3, 0],
                y: [0, -100],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            >
              {["💕", "💖", "❤️", "💗", "🌹", "✨", "💘", "💝"][i]}
            </motion.span>
          ))}
        </motion.div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <div className="mb-8 text-6xl animate-pulse-glow">💘</div>

        <h2 className="mb-12 text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
          {QUESTION}
        </h2>

        <div className="flex items-center justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleYes}
            className="rounded-full bg-primary px-12 py-5 text-xl font-bold text-primary-foreground shadow-xl transition-colors hover:bg-rose-deep"
          >
            {YES_TEXT}
          </motion.button>

          <motion.button
            animate={{ x: noPos.x, y: noPos.y, scale: noScale }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            className="rounded-full border-2 border-muted bg-card px-12 py-5 text-xl font-bold text-muted-foreground shadow-md"
          >
            {NO_TEXT}
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default QuestionSection;
