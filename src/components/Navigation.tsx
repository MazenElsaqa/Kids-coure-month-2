"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PointsHUD } from "./PointsHUD";

export function Navigation({
  sessionId,
  currentSlide,
  totalSlides,
  nextSlideId,
  prevSlideId,
  lesson,
}: {
  sessionId: string;
  currentSlide: number;
  totalSlides: number;
  nextSlideId: number | null;
  prevSlideId: number | null;
  lesson?: { title: string; slides: { id: number; title: string }[] };
}) {
  const router = useRouter();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const progress = (currentSlide / totalSlides) * 100;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target instanceof Element && e.target.closest("button, input, select, textarea, video, summary, [contenteditable=true]")) return;
      if (e.key === "ArrowRight" && nextSlideId) {
        router.push(`/session/${sessionId}?slide=${nextSlideId}`);
      } else if (e.key === "ArrowLeft" && prevSlideId) {
        router.push(`/session/${sessionId}?slide=${prevSlideId}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlideId, prevSlideId, router, sessionId]);

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen?.();
      else await document.documentElement.requestFullscreen?.();
    } catch {
      // Fullscreen is optional on browsers that disallow it.
    }
  };

  if (lesson) {
    return (
      <header className="lesson-toolbar">
        <progress className="lesson-progress" value={currentSlide} max={totalSlides} aria-label="Lesson progress" />
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3" aria-label="Lesson navigation">
          <Link className="lesson-button" href="/" aria-label="Home">
            <span className="sm:hidden" aria-hidden="true">⌂</span>
            <span className="hidden sm:inline">Home</span>
          </Link>
          <details className="relative" key={currentSlide}>
            <summary className="lesson-button" aria-label={`Slide ${currentSlide} / ${totalSlides}`}>
              <span className="hidden sm:inline">Slide</span> {currentSlide} / {totalSlides} ▾
            </summary>
            <ol className="lesson-menu" aria-label={lesson.title}>
              {lesson.slides.map(item => (
                <li key={item.id}>
                  <Link className="lesson-menu-link" aria-current={item.id === currentSlide ? "page" : undefined}
                    href={`/session/${sessionId}?slide=${item.id}`} prefetch={false}>{item.id}. {item.title}</Link>
                </li>
              ))}
            </ol>
          </details>
          <div className="ml-auto flex items-center gap-2">
            {prevSlideId && <Link className="lesson-button" aria-label="Previous slide" href={`/session/${sessionId}?slide=${prevSlideId}`}>←</Link>}
            {nextSlideId && <Link className="lesson-button lesson-button-primary" aria-label="Next slide" href={`/session/${sessionId}?slide=${nextSlideId}`}><span className="hidden sm:inline">Next</span> →</Link>}
            <button className="lesson-button" aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"} onClick={toggleFullscreen}>
              {isFullscreen ? "⤢" : "⛶"}
            </button>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <>
      {/* Progress Bar at the very top */}
      <div className="fixed top-0 left-0 w-full h-2 bg-slate-200 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation Controls */}
      <div className="fixed top-6 left-0 w-full px-8 z-40 pointer-events-none flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="pointer-events-auto bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all font-outfit font-bold text-slate-700 hover:text-primary flex items-center gap-2 border border-slate-200"
          >
            <span>🏠</span> Home
          </Link>
          <PointsHUD />
        </div>

        <div className="pointer-events-auto flex items-center gap-4 bg-white/80 backdrop-blur-md px-2 py-2 rounded-full shadow-sm border border-slate-200">
          {prevSlideId ? (
            <Link
              href={`/session/${sessionId}?slide=${prevSlideId}`}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              ◀️
            </Link>
          ) : (
            <div className="w-10 h-10 opacity-30 flex items-center justify-center grayscale">◀️</div>
          )}

          <div className="font-outfit font-bold text-slate-700 px-4 min-w-[100px] text-center">
            Slide {currentSlide} / {totalSlides}
          </div>

          {nextSlideId ? (
            <Link
              href={`/session/${sessionId}?slide=${nextSlideId}`}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-primary hover:bg-primary-dark text-white transition-colors shadow-md shadow-primary/30"
            >
              ▶️
            </Link>
          ) : (
            <div className="w-10 h-10 opacity-30 flex items-center justify-center grayscale">▶️</div>
          )}
        </div>

        <button
          onClick={toggleFullscreen}
          className="pointer-events-auto bg-white/80 backdrop-blur-md w-12 h-12 flex items-center justify-center rounded-full shadow-sm hover:shadow-md transition-all text-xl border border-slate-200"
          title="Toggle Fullscreen"
        >
          {isFullscreen ? "🗗" : "🖵"}
        </button>
      </div>
    </>
  );
}
