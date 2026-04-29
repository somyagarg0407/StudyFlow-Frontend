import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { ChevronLeft, ChevronRight, X, Lightbulb, Check, RotateCcw } from "lucide-react";
import { flashcardDecks } from "../data/flashcards";

export default function Flashcards() {
  const deck = flashcardDecks[0];
  const cards = deck.cards;
  const [currentIndex, setCurrentIndex] = useState(4); // Card 5 of 20 like design
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState([]);
  const [unknown, setUnknown] = useState([]);

  const card = cards[currentIndex % cards.length];
  const progress = ((currentIndex + 1) / deck.total) * 100;

  const handleNext = () => {
    setFlipped(false);
    setTimeout(() => setCurrentIndex((i) => Math.min(i + 1, deck.total - 1)), 150);
  };

  const handlePrev = () => {
    setFlipped(false);
    setTimeout(() => setCurrentIndex((i) => Math.max(i - 1, 0)), 150);
  };

  const markKnown = () => {
    setKnown([...known, currentIndex]);
    handleNext();
  };

  const markUnknown = () => {
    setUnknown([...unknown, currentIndex]);
    handleNext();
  };

  return (
    <MainLayout searchPlaceholder="Search decks...">
      <div className="max-w-3xl mx-auto">
        {/* Deck info + progress */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">{deck.subject}</h1>
              <p className="text-gray-500 text-sm">Deck: {deck.deck}</p>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-lg">
                Card {currentIndex + 1} of {deck.total}
              </span>
              <div className="w-48 h-1.5 bg-gray-200 rounded-full mt-2">
                <div
                  className="h-1.5 bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Flashcard */}
        <div className="flashcard-container mb-8">
          <div
            className={`flashcard cursor-pointer`}
            style={{ minHeight: 380 }}
            onClick={() => setFlipped(!flipped)}
          >
            {/* Front */}
            <div
              className={`flashcard-front absolute inset-0 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center p-10 text-center transition-opacity duration-300 ${flipped ? "opacity-0 pointer-events-none" : "opacity-100"}`}
            >
              <button
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-200 transition"
                onClick={(e) => { e.stopPropagation(); setFlipped(!flipped); }}
              >
                <RotateCcw size={14} />
              </button>
              <span className="text-xs font-bold text-primary tracking-widest uppercase mb-6">Key Term</span>
              <h2 className="text-5xl font-extrabold text-gray-900">{card.term}</h2>
              <p className="text-gray-400 text-sm mt-8 flex items-center gap-2">
                <Lightbulb size={14} />
                Tap anywhere to reveal explanation
              </p>
            </div>

            {/* Back */}
            <div
              className={`bg-white rounded-2xl border border-primary/30 shadow-md flex flex-col items-center justify-center p-10 text-center transition-opacity duration-300 ${flipped ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              style={{ minHeight: 380 }}
            >
              <span className="text-xs font-bold text-primary tracking-widest uppercase mb-4">Definition</span>
              <p className="text-xl font-semibold text-gray-800 leading-relaxed">{card.definition}</p>
              <p className="text-gray-400 text-sm mt-6">Tap to flip back</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 text-gray-600 font-semibold text-sm hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft size={18} /> Previous
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={markUnknown}
              className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-red-400 hover:bg-red-50 hover:border-red-200 transition"
            >
              <X size={18} />
            </button>
            <button
              onClick={() => setFlipped(!flipped)}
              className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-yellow-500 hover:bg-yellow-50 hover:border-yellow-200 transition"
            >
              <Lightbulb size={18} />
            </button>
            <button
              onClick={markKnown}
              className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-green-500 hover:bg-green-50 hover:border-green-200 transition"
            >
              <Check size={18} />
            </button>
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === deck.total - 1}
            className="flex items-center gap-2 bg-primary text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>

        {/* Stats */}
        {(known.length > 0 || unknown.length > 0) && (
          <div className="mt-8 flex justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{known.length}</div>
              <div className="text-xs text-gray-400">Known</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{unknown.length}</div>
              <div className="text-xs text-gray-400">Still Learning</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-400">{deck.total - known.length - unknown.length}</div>
              <div className="text-xs text-gray-400">Remaining</div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
