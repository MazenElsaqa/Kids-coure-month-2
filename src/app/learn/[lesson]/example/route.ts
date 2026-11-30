import { courseNumbers, getCourseLesson } from "@/data/course";

export function generateStaticParams() {
  return courseNumbers.filter(number => getCourseLesson(number)?.lesson.course?.code).map(number => ({ lesson: String(number) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ lesson: string }> }) {
  const { lesson } = await params;
  const number = Number(lesson);
  const code = /^\d+$/.test(lesson) ? getCourseLesson(number)?.lesson.course?.code : undefined;
  if (!code) return new Response("No Python example for this lesson.", { status: 404 });
  return new Response(`${code}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": `attachment; filename="lesson-${number}.py"` },
  });
}
