import { motion } from "framer-motion";
import PrivacyNote from "./PrivacyNote";

export default function Landing({ onWrite, onOpenArchive, hasLetters }) {
  return (
    <motion.div
      className="flex min-h-dvh w-full flex-col items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <main className="flex w-full max-w-[640px] flex-1 flex-col items-center justify-center text-center">
        <p className="font-serif text-2xl leading-relaxed text-text sm:text-3xl">
          is there something you never got to say?
        </p>

        <button
          type="button"
          onClick={onWrite}
          className="mt-12 rounded-md border border-hairline bg-panel px-7 py-3 font-serif text-lg text-text transition-colors duration-300 ease-in-out hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
        >
          write a letter
        </button>

        {hasLetters ? (
          <button
            type="button"
            onClick={onOpenArchive}
            className="mt-8 font-serif text-sm text-muted underline-offset-4 transition-colors duration-300 ease-in-out hover:text-text hover:underline focus:outline-none focus-visible:text-text"
          >
            your letters
          </button>
        ) : null}
      </main>

      <footer className="w-full max-w-[640px] py-10">
        <PrivacyNote />
      </footer>
    </motion.div>
  );
}
