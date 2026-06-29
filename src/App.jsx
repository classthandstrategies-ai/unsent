import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useLetters from "./hooks/useLetters";
import Landing from "./components/Landing";
import Writer from "./components/Writer";
import Archive from "./components/Archive";
import LetterView from "./components/LetterView";
import PrivacyNote from "./components/PrivacyNote";

// Calm crossfade shared by every view.
const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.5, ease: "easeInOut" },
};

export default function App() {
  const { letters, addLetter, removeLetter } = useLetters();
  const [view, setView] = useState("landing");
  const [selectedLetter, setSelectedLetter] = useState(null);

  // A selected letter takes precedence over the base view.
  const screen = selectedLetter ? "letter" : view;

  function handleKeep({ name, body }) {
    addLetter({ name, body });
    setView("archive");
  }

  function handleRelease() {
    // Draft was never saved; simply return home.
    setView("landing");
  }

  function handleOpen(letter) {
    setSelectedLetter(letter);
  }

  function handleReleased(id) {
    removeLetter(id);
    setSelectedLetter(null);
    setView("archive");
  }

  return (
    <main className="min-h-dvh bg-base text-text font-serif">
      <AnimatePresence mode="wait" initial={false}>
        {screen === "landing" && (
          <motion.div key="landing" {...fade} className="min-h-dvh">
            <Landing
              onWrite={() => setView("write")}
              onOpenArchive={() => setView("archive")}
              hasLetters={letters.length > 0}
            />
          </motion.div>
        )}

        {screen === "write" && (
          <motion.div key="write" {...fade} className="min-h-dvh">
            <Writer onKeep={handleKeep} onRelease={handleRelease} />
          </motion.div>
        )}

        {screen === "archive" && (
          <motion.div key="archive" {...fade} className="min-h-dvh">
            <Archive
              letters={letters}
              onBack={() => setView("landing")}
              onWrite={() => setView("write")}
              onOpen={handleOpen}
            />
            <PrivacyNote />
          </motion.div>
        )}

        {screen === "letter" && selectedLetter && (
          <motion.div key="letter" {...fade} className="min-h-dvh">
            <LetterView
              letter={selectedLetter}
              onBack={() => setSelectedLetter(null)}
              onReleased={handleReleased}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
