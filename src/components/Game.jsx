import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gameTech } from "../data/content";

function buildDeck() {
  const pairs = [...gameTech, ...gameTech];
  return pairs
    .map((label, i) => ({ id: `${label}-${i}`, label }))
    .sort(() => Math.random() - 0.5);
}

export default function Game() {
  const [deck, setDeck] = useState(buildDeck);
  const [flipped, setFlipped] = useState([]); // indices currently flipped
  const [matched, setMatched] = useState([]); // indices matched
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [best, setBest] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("ss_game_best");
    if (stored) setBest(parseInt(stored, 10));
  }, []);

  useEffect(() => {
    if (matched.length === deck.length && deck.length > 0) {
      setWon(true);
      const prev = parseInt(localStorage.getItem("ss_game_best") || "9999", 10);
      if (moves < prev) {
        localStorage.setItem("ss_game_best", String(moves));
        setBest(moves);
      }
    }
  }, [matched, deck.length, moves]);

  function handleFlip(index) {
    if (flipped.length === 2) return;
    if (flipped.includes(index) || matched.includes(index)) return;

    const next = [...flipped, index];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (deck[a].label === deck[b].label) {
        setTimeout(() => {
          setMatched((m) => [...m, a, b]);
          setFlipped([]);
        }, 500);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }

  function reset() {
    setDeck(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setWon(false);
  }

  return (
    <section id="play" className="px-6 sm:px-10 py-24 border-t border-line">
      <div className="mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4"
        >
          Take a break
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl sm:text-4xl font-semibold mb-3"
        >
          Match the stack
        </motion.h2>
        <p className="text-muted mb-8 max-w-lg text-sm leading-relaxed">
          Flip the cards and pair up the tools. Fewest moves wins, and your best score is saved
          locally so you can come back and beat it.
        </p>

        <div className="flex items-center gap-6 mb-6 font-mono text-xs uppercase tracking-widest text-muted">
          <span>Moves: <span className="text-paper">{moves}</span></span>
          <span>Best: <span className="text-paper">{best ?? "-"}</span></span>
          <button
            onClick={reset}
            className="ml-auto rounded-full border border-line px-4 py-1.5 hover:border-cyan hover:text-cyan transition-colors"
          >
            Restart
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
          {deck.map((card, i) => {
            const isFlipped = flipped.includes(i) || matched.includes(i);
            const isMatched = matched.includes(i);
            return (
              <button
                key={card.id}
                onClick={() => handleFlip(i)}
                className="relative aspect-[4/3] [perspective:600px]"
                aria-label={isFlipped ? card.label : "Hidden card"}
              >
                <motion.div
                  className="absolute inset-0 rounded-xl [transform-style:preserve-3d]"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* back */}
                  <div className="absolute inset-0 rounded-xl border border-line bg-panel flex items-center justify-center [backface-visibility:hidden]">
                    <span className="font-display text-2xl text-line">?</span>
                  </div>
                  {/* front */}
                  <div
                    className={`absolute inset-0 rounded-xl border flex items-center justify-center px-2 text-center [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                      isMatched
                        ? "border-cyan/50 bg-cyan/10 text-cyan"
                        : "border-amber/40 bg-amber/10 text-amber"
                    }`}
                  >
                    <span className="font-mono text-[10px] sm:text-xs font-medium leading-tight">{card.label}</span>
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {won && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 rounded-2xl border border-cyan/40 bg-cyan/5 p-6 text-center"
            >
              <p className="font-display text-xl font-semibold text-cyan mb-1">
                Solved in {moves} moves
              </p>
              <p className="text-sm text-muted mb-4">
                {best === moves ? "New best score." : `Best so far: ${best} moves.`}
              </p>
              <button
                onClick={reset}
                className="rounded-full bg-cyan text-ink px-6 py-2 font-display text-sm font-medium hover:bg-paper transition-colors"
              >
                Play again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
