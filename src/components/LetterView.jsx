import { useState } from "react";
import { motion } from "framer-motion";
import DissolveAnimation from "./DissolveAnimation.jsx";

function formatDate(ms) {
  return new Date(ms).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function LetterView({ letter, onBack, onReleased }) {
  const [releasing, setReleasing] = useState(false);

  return (
    <motion.div
      className="mx-auto w-full max-w-[640px] px-6 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {!releasing && (
        <button
          type="button"
          onClick={onBack}
          className="mb-12 text-sm text-muted transition-colors duration-300 hover:text-text"
        >
          back
        </button>
      )}

      <div className="text-sm text-muted">
        <span>{letter.name ? `for ${letter.name}` : "unaddressed"}</span>
        <span className="mx-2 text-hairline">·</span>
        <span>{formatDate(letter.createdAt)}</span>
      </div>

      <div className="mt-8">
        {releasing ? (
          <DissolveAnimation text={letter.body} onDone={() => onReleased(letter.id)} />
        ) : (
          <p className="whitespace-pre-wrap font-serif text-xl leading-relaxed text-text">
            {letter.body}
          </p>
        )}
      </div>

      {!releasing && (
        <div className="mt-14 flex items-center gap-8">
          <button
            type="button"
            onClick={onBack}
            className="text-sm text-muted transition-colors duration-300 hover:text-text"
          >
            keep it for now
          </button>
          <button
            type="button"
            onClick={() => setReleasing(true)}
            className="text-sm text-accent transition-colors duration-300 hover:text-text"
          >
            let it go
          </button>
        </div>
      )}
    </motion.div>
  );
}
