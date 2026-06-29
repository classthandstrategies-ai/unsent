import { motion } from "framer-motion";

// Presentational only: two gentle options + one calm line of supportive copy.
export default function ReleaseChoice({ onKeep, onLetGo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-10 flex flex-col items-center gap-6 text-center"
    >
      <p className="font-serif text-muted text-sm leading-relaxed">
        you can hold onto this, or let it go. both are okay.
      </p>
      <div className="flex items-center gap-8">
        <button
          type="button"
          onClick={onKeep}
          className="font-serif text-text/90 underline decoration-hairline underline-offset-4 transition-colors duration-300 hover:text-accent"
        >
          keep it
        </button>
        <button
          type="button"
          onClick={onLetGo}
          className="font-serif text-muted underline decoration-hairline underline-offset-4 transition-colors duration-300 hover:text-text/90"
        >
          let it go
        </button>
      </div>
    </motion.div>
  );
}
