import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DissolveAnimation from "./DissolveAnimation.jsx";
import ReleaseChoice from "./ReleaseChoice.jsx";

export default function Writer({ onKeep, onRelease }) {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [showChoice, setShowChoice] = useState(false);
  const [releasing, setReleasing] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const hasContent = body.trim().length > 0;

  // Composed text shown during the dissolve (greeting + body).
  const composed = name.trim() ? `dear ${name.trim()},\n\n${body}` : body;

  if (releasing) {
    return <DissolveAnimation text={composed} onDone={onRelease} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto w-full max-w-[640px] px-6 py-16"
    >
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="who is this for? (optional)"
        className="w-full bg-transparent font-serif text-muted placeholder:text-muted/60 text-lg outline-none border-b border-hairline pb-2 mb-10 focus:border-accent/40 transition-colors duration-300"
      />

      <textarea
        ref={textareaRef}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="write it here…"
        rows={12}
        className="w-full resize-none bg-transparent font-serif text-text placeholder:text-muted/50 text-lg leading-loose outline-none"
      />

      <div className="mt-8 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!showChoice ? (
            <motion.button
              key="done"
              type="button"
              disabled={!hasContent}
              onClick={() => setShowChoice(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: hasContent ? 1 : 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="font-serif text-muted text-sm underline decoration-hairline underline-offset-4 transition-colors duration-300 hover:text-text/90 disabled:cursor-default disabled:hover:text-muted"
            >
              done
            </motion.button>
          ) : (
            <ReleaseChoice
              key="choice"
              onKeep={() => onKeep({ name: name.trim(), body })}
              onLetGo={() => setReleasing(true)}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
