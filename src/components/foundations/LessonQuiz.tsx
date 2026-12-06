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
  const correctCount = questions.filter(([, , correct], index) => attempt.answers[index] === correct).length;
  const score = questions.length ? Math.round(correctCount * 100 / questions.length) / 10 : 0;
  return {
    attempt,
    begin,
    firstBlank,
    correctCount,
    score,
    answered: questions.filter((question, index) => validChoice(attempt.answers[index], question)).length,
    retry: () => setAttempt({ seed: randomSeed(), answers: {}, submitted: false }),
    answer: (index: number, choice: number) => setAttempt(previous => {
      const question = questions[index];
      if (!question || previous.submitted || validChoice(previous.answers[index], question) || !validChoice(choice, question)) {
        return previous;
      }
      return { ...previous, answers: { ...previous.answers, [index]: choice } };
    }),
  };
}

type Quiz = ReturnType<typeof useQuiz>;

function ScoreCard({ quiz, total }: { quiz: Quiz; total: number }) {
  const finished = quiz.answered === total;
  return <div className="cf-grade cf-live-grade" aria-live="polite" aria-atomic="true">
    <strong className="cf-score" aria-label={`Score: ${quiz.score} out of 10`} key={quiz.score}>
      {quiz.score}<span> / 10</span>
    </strong>
    <div>
      <p>{finished ? "Final score" : "Live score"}</p>
      <p>{quiz.correctCount} correct · {quiz.answered} of {total} answered</p>
    </div>
  </div>;
}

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

export function LessonQuiz({ question, index, total, quiz, onReview, showHint = false }: {
  question: Question; index: number; total: number; quiz: Quiz; onReview: () => void; showHint?: boolean;
}) {
  const { attempt, begin, answer } = quiz;
  const [, choices, correct, feedback, hint] = question;
  const selected = attempt.answers[index];
  const answered = validChoice(selected, question);
  const isCorrect = selected === correct;

  useEffect(() => {
    if (!attempt.seed) begin();
  }, [attempt.seed, begin]);

  return <div className="cf-quiz cf-exam" data-exam data-compact={showHint}>
    <ScoreCard quiz={quiz} total={total} />
    <div className="cf-exam-progress">
      <span className="cf-kicker">Question {index + 1} of {total}</span>
      {!showHint && <span>{quiz.answered} / {total} answered</span>}
      <progress value={quiz.answered} max={total} aria-label="Quiz questions answered" />
    </div>
    {showHint && hint && !answered && <details className="cf-quiz-hint" key={index}><summary>Need a hint?</summary><p>{hint}</p></details>}
    <div className="cf-choices" role="group" aria-label="Answer choices">
      {attempt.seed > 0 && shuffled(choices.length, attempt.seed, index).map((position, i) => {
        const picked = selected === position;
        const state = answered && position === correct ? "correct"
          : answered && picked ? "incorrect" : undefined;
        return <button type="button" key={position} aria-pressed={picked} aria-disabled={answered || attempt.submitted}
          data-answer={state} onClick={() => answer(index, position)}>
          <span className="cf-answer-letter" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
          <span>{choices[position]}</span>
          {state && <span className="cf-answer-state">{{
            correct: picked ? "✓ Correct · your answer" : "✓ Correct answer",
            incorrect: "✕ Incorrect · your answer",
          }[state]}</span>}
        </button>;
      })}
    </div>
    <p className="cf-result cf-instant-feedback" data-answer={answered ? isCorrect ? "correct" : "incorrect" : undefined}
      role="status">{answered
        ? `${isCorrect ? "Correct." : "Incorrect."} ${feedback}`
        : "Pick one answer to see your result and update your score."}</p>
    <button type="button" onClick={onReview}>{quiz.answered === total ? "See final results" : "Review progress"}</button>
  </div>;
}

export function QuizReview({ questions, quiz, goToQuestion, distinguishProgress = false }: {
  questions: Question[]; quiz: Quiz; goToQuestion: (index: number) => void; distinguishProgress?: boolean;
}) {
  const { attempt } = quiz;
  const complete = quiz.firstBlank < 0;

  return <div className="cf-quiz cf-exam cf-exam-summary" data-exam>
    <ScoreCard quiz={quiz} total={questions.length} />
    {complete ? <>
      <p>{quiz.correctCount === questions.length
        ? "Great work! You got every answer right."
        : "Review the explanations and see if you can beat your score next time."}</p>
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
      <p>{distinguishProgress ? "Your quiz is in progress. Each question has equal weight. Answer the remaining questions to see your final result."
        : "Each question has equal weight. Answer the remaining questions to complete your quiz."}</p>
      <ol className="cf-question-grid" aria-label="Check your answers">
        {questions.map((question, index) => <li key={index}><button type="button" onClick={() => goToQuestion(index)}>
          Q{index + 1} · {!validChoice(attempt.answers[index], question) ? "Unanswered"
            : attempt.answers[index] === question[2] ? "Correct" : "Incorrect"}</button></li>)}
      </ol>
      <button type="button" className="cf-primary" onClick={() => goToQuestion(quiz.firstBlank)}>Go to unanswered question</button>
    </>}
  </div>;
}
