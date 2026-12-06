import type { FoundationLesson } from "@/data/foundations";
import { teachingSupport, type TeachingSupport } from "@/data/course/teaching";
import { unitOneTeaching } from "@/data/unitOne";
import type { OnlineLesson } from "@/data/unitOneOnline";

const timePlan = [
  ["5 min", "Recall"], ["25 min", "Theory and visual explanation"], ["7 min", "Worked example"],
  ["5 min", "Quiz"], ["14 min", "Practice"], ["4 min", "Exit check"],
];

const onlineTimePlan = [
  ["5 min", "Opening and predictions"], ["25 min", "Photos and theory"], ["7 min", "Clip or worked example"],
  ["14 min", "Guided and independent practice"], ["5 min", "Quiz and feedback"], ["4 min", "Homework briefing"],
];
export function TeacherGuide({ lesson, lessonNumber, online, teaching }: {
  lesson: FoundationLesson; lessonNumber: number; online?: OnlineLesson; teaching?: TeachingSupport;
}) {
  const support = teaching ?? unitOneTeaching[lessonNumber] ?? teachingSupport[lessonNumber];
  return <details className="cf-teacher">
    <summary>Teacher guide · 60 minutes</summary>
    <dl className="cf-pacing">{(online ? onlineTimePlan : timePlan).map(([time, label]) => <div key={label}><dt>{time}</dt>
      <dd>{label}</dd></div>)}</dl>
    <p><strong>Learning goal.</strong> {support?.goal ?? lesson.summary}</p>
    {online ? <p><strong>Screen share.</strong> {online.host}</p> : support && <p><strong>Prepare.</strong> {support.materials}</p>}
    <p><strong>Start.</strong> {lesson.opening} Ask two learners for predictions before showing the example.</p>
    {online && <p><strong>Use the time in class.</strong> Pick one photo question and the theory linked to the live example. Use the clip as part of the worked-example block if it suits the class. Leave the extra theory and examples in Study Notes for independent reading.</p>}
    <h3>Teach and check understanding · 25 minutes</h3>
    <ol className="cf-teacher-topics">{lesson.topics.map(topic => <li key={topic.title}>
      <strong>{topic.title}.</strong> {topic.notes} <span>{topic.example}</span>
    </li>)}</ol>
    {support && <>
      <p><strong>Watch for.</strong> {support.misconception}</p>
      <p><strong>Ask the class.</strong> {support.check}</p>
      <p><strong>If learners are unsure.</strong> {support.ifUnsure}</p>
    </>}
    {(online || lessonNumber <= 10) && <p><strong>Quiz.</strong> The score out of 10 updates after each answer. Pause on one mistake and read the explanation together. If time runs short, learners can finish the attempt after class.</p>}
    <p><strong>Practise together.</strong> {lesson.practice[0]}</p>
    <p><strong>Independent task.</strong> {lesson.practice[1]}</p>
    <p><strong>Look for.</strong> {lesson.practice[2]}</p>
    {support && <p><strong>Extra challenge.</strong> {support.challenge}</p>}
    {online
      ? <p><strong>Homework.</strong> Introduce “{online.homework.title}” and show what to hand in. Ask learners to share their work in the existing class channel or bring it to the next call.</p>
      : <p><strong>Exit check.</strong> {lesson.exit}</p>}
  </details>;
}
