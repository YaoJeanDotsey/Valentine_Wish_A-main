import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

/* ─── EDITABLE TEXT ─── */
const HERO_TITLE = "Pour ma femme ❤️";
const HERO_SUBTITLE = "Ceci est un cadeau specialement conçu pour toi";
const BUTTON_TEXT = "Continue";
/* ────────────────────── */

interface Props {
  onContinue: () => void;
}

const HeroSection = ({ onContinue }: Props) => (
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroBg}
        alt=""
        className="h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
    </div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative z-10 mx-auto max-w-xl px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="mx-auto mb-8 text-6xl animate-pulse-glow"
      >
      </motion.div>

      <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
        {HERO_TITLE}
      </h1>

      <p className="mb-10 text-lg text-muted-foreground md:text-xl">
        {HERO_SUBTITLE}
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onContinue}
        className="rounded-full bg-primary px-10 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-rose-deep"
      >
        {BUTTON_TEXT}
      </motion.button>
    </motion.div>
  </section>
);

export default HeroSection;
