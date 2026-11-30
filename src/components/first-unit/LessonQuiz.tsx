"use client";

import { useState } from "react";
import type { firstLessons } from "@/data/firstUnit";

export function LessonQuiz({ questions }: { questions: (typeof firstLessons)[number]["quiz"] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const score = questions.reduce((total, question, i) => total + Number(answers[i] === question.answer), 0);
  return (
    <form className="fu-quiz" onSubmit={event => { event.preventDefault(); setChecked(true); }}>
      {questions.map((question, i) => (
        <fieldset key={question.prompt}>
          <legend>{i + 1}. {question.prompt}</legend>
          {question.choices.map((choice, j) => (
            <label key={choice} data-correct={checked && j === question.answer}>
              <input type="radio" name={`question-${i}`} checked={answers[i] === j} disabled={checked} onChange={() => setAnswers({ ...answers, [i]: j })} /> {choice}
            </label>
          ))}
          {checked && <p className="fu-feedback">{answers[i] === question.answer ? "Correct." : "Review this one."} {question.explanation}</p>}
        </fieldset>
      ))}
      <div className="fu-actions">
        <button className="fu-button" type="submit" disabled={checked || Object.keys(answers).length < questions.length}>Check answers</button>
        {checked && <button className="fu-button fu-quiet" type="button" onClick={() => { setAnswers({}); setChecked(false); }}>Try again</button>}
        <p role="status">{checked ? `${score} of ${questions.length} correct.` : `${Object.keys(answers).length} of ${questions.length} answered.`}</p>
      </div>
    </form>
  );
}
