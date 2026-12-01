"use client";

import { useEffect } from "react";
import { resumeKey, useLearningState } from "../foundations/learningState";
import styles from "./LearningPath.module.css";

export function ContinueLearning({ lessons }: { lessons: { href: string; title: string }[] }) {
  const [resume] = useLearningState<{ lesson: number; slide: string } | null>(resumeKey, null);
  const lesson = resume && lessons[resume.lesson - 1];
  if (!lesson || !resume || typeof resume.slide !== "string" || !/^[a-z0-9-]+$/.test(resume.slide)) return null;

  return <a href={`${lesson.href}#${resume.slide}`} className={styles.resume}>
    <strong>Continue learning →</strong><span>{lesson.title}</span>
  </a>;
}

export function OpenLinkedUnit() {
  useEffect(() => {
    function openUnit() {
      if (!/^#unit-\d+$/.test(location.hash)) return;
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.scrollIntoView({ block: "start" });
    }
    openUnit();
    window.addEventListener("hashchange", openUnit);
    return () => window.removeEventListener("hashchange", openUnit);
  }, []);
  return null;
}
