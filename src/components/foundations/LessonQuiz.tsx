"use client";

import { useCallback, useEffect } from "react";
import type { Question } from "@/data/foundations";
import { useLearningState } from "./learningState";

type Attempt = { seed: number; answers: Record<string, string[]> };

const emptyAttempt: Attempt = { seed: 0, answers: {} };

function randomSeed() {
  return crypto.getRandomValues(new Uint32Array(1))[0] || 1;
}

function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return value >>> 0;
}

export function useQuiz(lesson: string, questions: Question[]) {
  const version = hash(JSON.stringify(questions));
  const [attempt, setAttempt] = useLearningState(`lesson:${lesson}:quiz:${version}`, emptyAttempt);
  const begin = useCallback(() => setAttempt(previous => previous.seed ? previous : { ...previous, seed: randomSeed() }), [setAttempt]);
  return {
    attempt,
    begin,
    retry: () => setAttempt({ seed: randomSeed(), answers: {} }),
    answer: (id: string, choice: string, correct: string) => setAttempt(previous => {
      const tries = previous.answers[id] ?? [];
      if (tries.includes(correct) || tries.length >= 2 || tries.includes(choice)) return previous;
      return { ...previous, answers: { ...previous.answers, [id]: [...tries, choice] } };
    }),
  };
}

function shuffled(choices: readonly string[], seed: number, id: string) {
  const result = [...choices];
  let value = (seed ^ hash(id)) || 1;
  for (let i = result.length - 1; i > 0; i--) {
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    const j = (value >>> 0) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function LessonQuiz({ question, index, total, quiz }: {
  question: Question; index: number; total: number; quiz: ReturnType<typeof useQuiz>;
}) {
  const { attempt, begin, answer } = quiz;
  const [, choices, correctIndex, feedback, hint] = question;
  const id = `quiz-${index + 1}`;
  const correct = choices[correctIndex];
  const tries = attempt.answers[id] ?? [];
  const latest = tries.at(-1);
  const solved = latest === correct;
  const finished = solved || tries.length >= 2;

  useEffect(() => {
    if (!attempt.seed) begin();
  }, [attempt.seed, begin]);

  return <div className="cf-quiz">
    <p className="cf-kicker">Question {index + 1} / {total}</p>
    <div className="cf-choices">
      {attempt.seed > 0 && shuffled(choices, attempt.seed, id).map(choice => (
        <button type="button" key={choice} aria-pressed={latest === choice} aria-disabled={finished || tries.includes(choice)}
          onClick={() => answer(id, choice, correct)}>{choice}</button>
      ))}
    </div>
    <p className="cf-result" role="status">{solved
      ? `Correct${tries.length > 1 ? " after a second try" : " on your first try"}. ${feedback}`
      : finished ? `Answer: ${correct}. ${feedback}`
      : tries.length ? hint ?? "Look back at the worked example. What changed, and which choice fits that change? Try once more."
      : "Choose an answer and explain your reasoning."}</p>
  </div>;
}

export function QuizReview({ questions, quiz, onRetry }: {
  questions: Question[]; quiz: ReturnType<typeof useQuiz>; onRetry: () => void;
}) {
  const results = questions.map(([, choices, correct], index) => {
    const tries = quiz.attempt.answers[`quiz-${index + 1}`] ?? [];
    return { count: tries.length, correct: tries.at(-1) === choices[correct] };
  });
  return <>
    <p>{results.filter(result => result.correct && result.count === 1).length} correct first time ·{" "}
      {results.filter(result => result.correct && result.count > 1).length} correct after retry ·{" "}
      {results.filter(result => !result.correct && result.count === 2).length} to review ·{" "}
      {results.filter(result => result.count === 1 && !result.correct).length} with a retry left ·{" "}
      {results.filter(result => !result.count).length} unanswered</p>
    <button type="button" onClick={() => { quiz.retry(); onRetry(); }}>Try quiz again</button>
  </>;
}
