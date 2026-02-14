import { motion } from "framer-motion";
import eyesImg from "@/assets/photo1.jpeg";
import perspImg from "@/assets/photo2.jpeg";
import authImg from "@/assets/photo3.jpeg";

/* ─── EDITABLE REASONS ─── */
const REASONS = [
  { photo: eyesImg, caption: "Ton sourire innocent ☺" },
  { photo: perspImg, caption: "Ta personnalité ✨" },
  { photo: authImg, caption: "Ton amour 💖" },
];
const SECTION_TITLE = "Ce qui te rend special pour moi c'est😍";
/* ─────────────────────── */

interface Props {
  onContinue: () => void;
}

const ROTATIONS = [-6, 4, -3, 5, -4, 3];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.18, duration: 0.55, ease: "easeOut" as const },
  }),
};

const ReasonsSection = ({ onContinue }: Props) => (
  <section className="relative flex min-h-screen items-center justify-center px-4 py-20">
    <div className="mx-auto max-w-5xl text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
      >
        {SECTION_TITLE}
      </motion.h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map((reason, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ scale: 1.06, rotate: 0, y: -8 }}
            style={{ rotate: ROTATIONS[i % ROTATIONS.length] }}
            className="group cursor-pointer rounded-sm bg-white p-3 pb-14 shadow-[4px_6px_20px_rgba(0,0,0,0.15)] transition-shadow hover:shadow-[6px_10px_30px_rgba(0,0,0,0.25)]"
          >
            {/* Photo area */}
            <div className="aspect-[3/4] w-full overflow-hidden bg-muted">
              <img
                src={reason.photo}
                alt={reason.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {/* Caption — handwriting style */}
            <p className="mt-4 text-center font-serif text-base italic text-foreground/80 md:text-lg">
              {reason.caption}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onContinue}
        className="mt-14 rounded-full bg-primary px-10 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-rose-deep"
      >
        On continue
      </motion.button>
    </div>
  </section>
);

export default ReasonsSection;
