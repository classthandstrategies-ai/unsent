import { motion } from "framer-motion";

function formatDate(ms) {
  return new Date(ms).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Archive({ letters, onBack, onWrite, onOpen }) {
  return (
    <motion.div
      className="mx-auto w-full max-w-[640px] px-6 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <button
        type="button"
        onClick={onBack}
        className="mb-12 text-sm text-muted transition-colors duration-300 hover:text-text"
      >
        back
      </button>

      <h1 className="font-serif text-3xl text-text">your letters</h1>

      {letters.length === 0 ? (
        <p className="mt-10 font-serif text-lg leading-relaxed text-muted">
          nothing here yet. when there is something you never got to say, you can write it down.
        </p>
      ) : (
        <ul className="mt-10 divide-y divide-hairline border-t border-hairline">
          {letters.map((letter) => (
            <li key={letter.id}>
              <button
                type="button"
                onClick={() => onOpen(letter)}
                className="group flex w-full flex-col items-start gap-1 py-5 text-left transition-colors duration-300"
              >
                <span className="font-serif text-lg text-text transition-colors duration-300 group-hover:text-accent">
                  {letter.name ? `for ${letter.name}` : "unaddressed"}
                </span>
                <span className="text-sm text-muted">{formatDate(letter.createdAt)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onWrite}
        className="mt-12 text-sm text-accent transition-colors duration-300 hover:text-text"
      >
        write a letter
      </button>
    </motion.div>
  );
}
