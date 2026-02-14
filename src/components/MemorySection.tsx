import { motion } from "framer-motion";
import memoryImg from "@/assets/memory-placeholder.jpg";

/* ─── EDITABLE TEXT ─── */
const PHOTO_CAPTION = "One of my favorite memories with you 💕";
const MEMORY_MESSAGE =
  "Every moment we share becomes a treasure I hold close to my heart. This is just one of so many beautiful memories we've created together.";
/* ────────────────────── */

interface Props {
  onContinue: () => void;
}

const MemorySection = ({ onContinue }: Props) => (
  <section className="relative flex min-h-screen items-center justify-center px-4 py-20">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-lg text-center"
    >
      {/* Photo frame */}
      <div className="relative mx-auto mb-8 w-72 sm:w-80 md:w-96">
        <div className="overflow-hidden rounded-2xl border-4 border-gold/40 shadow-xl">
          <img
            src={memoryImg}
            alt="Our memory together"
            className="aspect-square w-full object-cover"
            loading="lazy"
          />
        </div>
        {/* Decorative corner hearts */}
        <span className="absolute -left-3 -top-3 text-2xl animate-float">💖</span>
        <span className="absolute -bottom-3 -right-3 text-2xl animate-float" style={{ animationDelay: "1s" }}>
          💖
        </span>
      </div>

      <p className="mb-4 font-serif text-2xl font-semibold text-foreground">
        {PHOTO_CAPTION}
      </p>

      <p className="mb-10 text-muted-foreground">{MEMORY_MESSAGE}</p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onContinue}
        className="rounded-full bg-primary px-10 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-rose-deep"
      >
        I'm Ready… 💌
      </motion.button>
    </motion.div>
  </section>
);

export default MemorySection;
