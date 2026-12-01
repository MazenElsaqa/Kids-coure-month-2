"use client";

import { useCallback, useEffect } from "react";
import type { Question } from "@/data/foundations";
import { useLearningState } from "./learningState";

type Attempt = { seed: number; answers: Record<number, number>; submitted: boolean };
const emptyAttempt: Attempt = { seed: 0, answers: {}, submitted: false };

function randomSeed() {
  return crypto.getRandomValues(new Uint32Array(1))[0] || 1;
}

function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return value >>> 0;
}

function validChoice(choice: number | undefined, question: Question) {
  return typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice < question[1].length;
}

export function useQuiz(lesson: string, questions: Question[]) {
  const version = hash(JSON.stringify(questions));
  const [attempt, setAttempt] = useLearningState(`lesson:${lesson}:exam:${version}`, emptyAttempt);
  const begin = useCallback(() => {
    setAttempt(previous => previous.seed ? previous : { ...previous, seed: randomSeed() });
  }, [setAttempt]);
  const firstBlank = questions.findIndex((question, index) => !validChoice(attempt.answers[index], question));
  return {
    attempt,
    begin,
    firstBlank,
    answered: questions.filter((question, index) => validChoice(attempt.answers[index], question)).length,
    retry: () => setAttempt({ seed: randomSeed(), answers: {}, submitted: false }),
    answer: (index: number, choice: number) => setAttempt(previous => {
      if (previous.submitted) return previous;
      return { ...previous, answers: { ...previous.answers, [index]: choice } };
    }),
    submit: () => setAttempt(previous => (previous.submitted || !questions.length ||
      !questions.every((question, index) => validChoice(previous.answers[index], question))
      ? previous : { ...previous, submitted: true })),
  };
}

type Quiz = ReturnType<typeof useQuiz>;

function shuffled(length: number, seed: number, index: number) {
  const result = Array.from({ length }, (_, position) => position);
  let value = (seed ^ hash(String(index))) || 1;
  for (let i = length - 1; i > 0; i--) {
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    const j = (value >>> 0) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function LessonQuiz({ question, index, total, quiz, onReview }: {
  question: Question; index: number; total: number; quiz: Quiz; onReview: () => void;
}) {
  const { attempt, begin, answer } = quiz;
  const [, choices, correct, feedback] = question;
  const selected = attempt.answers[index];

  useEffect(() => {
    if (!attempt.seed) begin();
  }, [attempt.seed, begin]);

  return <div className="cf-quiz cf-exam" data-exam>
    <div className="cf-exam-progress">
      <span className="cf-kicker">Question {index + 1} of {total}</span>
      <span>{quiz.answered} / {total} answered</span>
      <progress value={quiz.answered} max={total} aria-label="Quiz questions answered" />
    </div>
    <div className="cf-choices" role="group" aria-label="Answer choices">
      {attempt.seed > 0 && shuffled(choices.length, attempt.seed, index).map((position, i) => {
        const picked = selected === position;
        const state = attempt.submitted && position === correct ? "correct"
          : attempt.submitted && picked ? "incorrect" : picked ? "chosen" : undefined;
        return <button type="button" key={position} aria-pressed={picked} aria-disabled={attempt.submitted}
          data-answer={state} onClick={() => { if (!attempt.submitted) answer(index, position); }}>
          <span className="cf-answer-letter" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
          <span>{choices[position]}</span>
          {state && <span className="cf-answer-state">{{
            correct: picked ? "✓ Correct · your answer" : "✓ Correct answer",
            incorrect: "✕ Incorrect · your answer",
            chosen: "Selected",
          }[state]}</span>}
        </button>;
      })}
    </div>
    <p className="cf-result" role="status">{attempt.submitted
      ? `${selected === correct ? "Correct." : "Incorrect."} ${feedback}`
      : selected === undefined ? "Pick one answer. Your quiz is marked out of 10." : "Answer saved. You can change it until you submit."}</p>
    <button type="button" onClick={onReview}>{attempt.submitted ? "Back to results" : "Review and submit"}</button>
  </div>;
}

export function QuizReview({ questions, quiz, goToQuestion }: {
  questions: Question[]; quiz: Quiz; goToQuestion: (index: number) => void;
}) {
  const { attempt } = quiz;
  const correctCount = questions.filter(([, , correct], index) => attempt.answers[index] === correct).length;
  const score = Math.round(correctCount * 100 / questions.length) / 10;
  const complete = quiz.firstBlank < 0;

  return <div className="cf-quiz cf-exam cf-exam-summary" data-exam>
    {attempt.submitted ? <>
      <div className="cf-grade" role="status">
        <strong className="cf-score" aria-label={`Score: ${score} out of 10`}>{score}<span> / 10</span></strong>
        <div><p>{correctCount} of {questions.length} correct</p><p>{correctCount === questions.length
          ? "Great work! You got every answer right."
          : "Review the explanations below, then try for a higher score."}</p></div>
      </div>
      <ol className="cf-exam-results">
        {questions.map(([prompt, choices, correct, feedback], index) => {
          const selected = attempt.answers[index];
          const isCorrect = selected === correct;
          return <li key={index} data-answer={isCorrect ? "correct" : "incorrect"}>
            <strong>{isCorrect ? "✓ Correct" : "✕ Incorrect"} · Question {index + 1}</strong>
            <p>{prompt}</p>
            <p>Your answer: {choices[selected]}</p>
            {!isCorrect && <p>Correct answer: {choices[correct]}</p>}
            <p>{feedback}</p>
          </li>;
        })}
      </ol>
      <button type="button" onClick={() => { quiz.retry(); goToQuestion(0); }}>Try quiz again</button>
    </> : <>
      <p role="status">{quiz.answered} of {questions.length} answered. Each question has equal weight. The total is out of 10.</p>
      <ol className="cf-question-grid" aria-label="Check your answers">
        {questions.map((question, index) => <li key={index}><button type="button" onClick={() => goToQuestion(index)}>
          Q{index + 1} · {validChoice(attempt.answers[index], question) ? "Answered" : "Unanswered"}</button></li>)}
      </ol>
      <div className="cf-actions">
        {!complete && <button type="button" onClick={() => goToQuestion(quiz.firstBlank)}>Go to unanswered question</button>}
        <button type="button" className="cf-primary" disabled={!complete} onClick={quiz.submit}>Submit quiz</button>
      </div>
    </>}
  </div>;
}
