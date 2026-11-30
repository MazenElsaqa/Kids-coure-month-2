import type { FoundationLesson } from "@/data/foundations";

const timePlan = [["5 min", "Recall"], ["20 min", "Explain"], ["8 min", "Quiz"], ["22 min", "Practice"], ["5 min", "Exit check"]];

export function TeacherGuide({ lesson }: { lesson: FoundationLesson }) {
  const first = lesson.topics[0];
  return <details className="cf-teacher">
    <summary>Teacher guide · 60 minutes</summary>
    <dl className="cf-pacing">{timePlan.map(([time, label]) => <div key={label}><dt>{time}</dt><dd>{label}</dd></div>)}</dl>
    <p><strong>Start.</strong> {lesson.opening} Ask two learners for predictions before showing the example.</p>
    <p><strong>Explain.</strong> {first.notes} Demonstrate the worked example before independent work. Use the Quiz button for the theory check.</p>
    <p><strong>Practise together.</strong> {lesson.practice[0]}</p>
    <p><strong>Independent task.</strong> {lesson.practice[1]}</p>
    <p><strong>Look for.</strong> {lesson.practice[2]}</p>
    <p><strong>Exit check.</strong> {lesson.exit}</p>
  </details>;
}
