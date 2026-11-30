"use client";

import { SlideData } from "@/data/types";
import { motion } from "framer-motion";
import { NewWord } from "./NewWord";
import { QuizSlide } from "./QuizSlide";
import { GameEmbed } from "./GameEmbed";
import { VideoEmbed } from "./VideoEmbed";
import { VisualBlocksContainer } from "./VisualBlocks";
import { FlipCardsContainer } from "./FlipCards";
import { UiTour } from "./UiTour";
import { DebugSlide } from "./DebugSlide";
import { BadgeUnlock } from "./BadgeUnlock";
import { AlgorithmLab } from "./AlgorithmLab";
import { AlgorithmVideo } from "./AlgorithmVideo";
import { getBadgeForSession } from "@/data/badges";

function CodePanel({ lines }: { lines: string[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.35 }}
      className="w-full mt-8 rounded-3xl overflow-hidden bg-slate-950 shadow-2xl ring-8 ring-white/80"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-slate-900 border-b border-slate-700">
        <span className="font-outfit font-bold text-lg text-slate-100">Build this script</span>
        <span className="font-fira text-sm text-amber-300">Scratch blocks · top to bottom</span>
      </div>
      <pre className="px-6 py-5 overflow-x-auto text-left font-fira text-lg md:text-xl leading-relaxed text-emerald-300">
        {lines.map((line, idx) => (
          <code key={idx} className="block whitespace-pre">
            {line}
          </code>
        ))}
      </pre>
    </motion.div>
  );
}

export function SlideLayout({
  slide,
  sessionId,
  showBadge,
  labTheme = false,
}: {
  slide: SlideData;
  sessionId?: number;
  showBadge?: boolean;
  labTheme?: boolean;
}) {
  // Background variants
  const bgClasses = {
    default: "bg-slate-50",
    blue: "bg-blue-50",
    purple: "bg-purple-50",
    green: "bg-green-50",
    orange: "bg-orange-50",
  };

  const bgClass = bgClasses[slide.bgVariant || "default"];

  // Screenshot tours need the vertical room, so the heading gets compact.
  const compact = slide.type === "ui-tour";
  const Heading = labTheme ? "h1" : "h2";

  return (
    <div className={`flex flex-col items-center ${labTheme ? "px-4 py-8 sm:px-8 sm:py-12" : `min-h-screen pt-24 pb-32 px-8 justify-center transition-colors duration-500 ${bgClass}`}`}>
      <motion.div
        key={`slide-content-${slide.id}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5 }}
        className="lesson-slide-content w-full max-w-6xl mx-auto flex flex-col items-center"
      >
        {/* Title */}
        <div className={compact ? "flex items-center gap-4 self-start mb-6" : "text-center mb-8"}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className={compact ? "text-4xl" : labTheme ? "text-4xl mb-3" : "text-6xl mb-4"}
          >
            {slide.emoji}
          </motion.div>
          <Heading
            className={`font-outfit font-extrabold tracking-tight ${labTheme ? "text-white" : "text-slate-800"} ${
              compact ? "text-3xl md:text-4xl" : labTheme ? "text-3xl sm:text-5xl text-balance" : "text-5xl md:text-6xl"
            }`}
          >
            {slide.title}
          </Heading>
        </div>

        {/* Real-screenshot tour of the Scratch editor */}
        {slide.type === "ui-tour" && slide.uiTour && (
          <UiTour tour={slide.uiTour} />
        )}

        {slide.algorithmDemo && (
          <>
            <p className="mb-5 max-w-xl text-center text-lg leading-relaxed text-slate-200">{slide.content.join(" ")}</p>
            <AlgorithmLab demo={slide.algorithmDemo} />
          </>
        )}

        {slide.type === "video" && slide.localVideo && (
          <AlgorithmVideo video={slide.localVideo} prompt={slide.videoPrompt} />
        )}

        {/* Content Type specific rendering */}
        {slide.type === "quiz" && slide.quiz && (
          <QuizSlide quiz={slide.quiz} />
        )}

        {slide.type === "debug" && slide.debug && (
          <DebugSlide debug={slide.debug} />
        )}

        {slide.type === "game" && slide.gameUrl && (
          <GameEmbed url={slide.gameUrl} />
        )}

        {slide.type === "video" && slide.videoUrl && (
          <VideoEmbed
            url={slide.videoUrl}
            title={slide.title}
            prompt={slide.videoPrompt}
          />
        )}

        {slide.type === "review" && showBadge && sessionId !== undefined && getBadgeForSession(sessionId) && (
          <BadgeUnlock sessionId={sessionId} badge={getBadgeForSession(sessionId)!} />
        )}

        {slide.type === "review" && slide.reviewPoints && (
          <div className="w-full max-w-3xl bg-white rounded-3xl p-8 shadow-xl border-t-8 border-primary">
            <ul className="space-y-4">
              {slide.reviewPoints.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="font-inter text-2xl text-slate-700 flex items-start"
                >
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {/* Standard Image + Content */}
        {!slide.algorithmDemo && (slide.type === "content" || slide.type === "homework" || slide.type === "activity") && (
          <div className="flex flex-col md:flex-row gap-12 items-center w-full max-w-5xl">
            {/* Image section */}
            {slide.image && (
              <motion.div
                className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-slate-200 aspect-[4/3] flex items-center justify-center relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                {/* Fallback while we generate real images later, or if image is missing */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Placeholder if image not found
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('bg-gradient-to-br', 'from-slate-200', 'to-slate-300');
                    const span = document.createElement('span');
                    span.className = 'text-slate-400 font-outfit text-xl absolute';
                    span.innerText = 'Image goes here';
                    e.currentTarget.parentElement?.appendChild(span);
                  }}
                />
              </motion.div>
            )}

            {/* Text section */}
            <div className={`w-full ${slide.image ? "md:w-1/2" : "max-w-3xl text-center"}`}>
              <div className="space-y-6">
                {slide.content.map((text, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className={labTheme ? "font-inter text-lg md:text-2xl text-slate-100 leading-relaxed font-medium" : "font-inter text-2xl md:text-3xl text-slate-700 leading-relaxed font-medium"}
                  >
                    {text}
                  </motion.p>
                ))}
              </div>

              {/* Step-by-step instructions for activities */}
              {slide.activitySteps && slide.activitySteps.length > 0 && (
                <ol className="mt-8 flex flex-col gap-3 text-left">
                  {slide.activitySteps.map((step, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + idx * 0.09 }}
                      className="flex gap-4 items-start bg-white/80 rounded-2xl px-5 py-4 shadow-sm ring-1 ring-slate-900/5"
                    >
                      <span className="font-fira font-bold text-lg w-8 h-8 shrink-0 rounded-full bg-slate-800 text-slate-50 flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="font-inter text-xl text-slate-700 leading-relaxed">
                        {step}
                      </span>
                    </motion.li>
                  ))}
                </ol>
              )}

              {/* Visual Blocks */}
              {slide.visualBlocks && slide.visualBlocks.length > 0 && (
                <VisualBlocksContainer blocks={slide.visualBlocks} />
              )}

              {/* New Word */}
              {slide.newWord && (
                <div className="mt-12">
                  <NewWord wordData={slide.newWord} />
                </div>
              )}

              {/* Keep exact code beside the explanation on build slides */}
              {slide.codeSnippet && slide.codeSnippet.length > 0 && (
                <CodePanel lines={slide.codeSnippet} />
              )}
            </div>
          </div>
        )}

        {/* Code for game/review/homework slides that do not use the standard two-column block */}
        {slide.type !== "content" && slide.type !== "homework" && slide.type !== "activity" && slide.codeSnippet && slide.codeSnippet.length > 0 && (
          <div className="w-full max-w-4xl">
            <CodePanel lines={slide.codeSnippet} />
          </div>
        )}

        {/* Interactive Flip Cards */}
        {slide.flipCards && slide.flipCards.length > 0 && (
          <FlipCardsContainer cards={slide.flipCards} />
        )}
      </motion.div>
    </div>
  );
}
