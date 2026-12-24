/**
 * The lesson page's "before first paint" mark: a tiny blocking script that
 * reads the lesson log and the progress record straight from localStorage and
 * sets LESSON_RESUME_ATTRIBUTE on <html> when this browser saved a section of
 * this lesson and the lesson is not marked done (resumeSection in
 * src/lib/continue-lesson.ts), so the "Resume at" row has its space before
 * React hydrates and nothing below it moves. It never writes storage and fails
 * silently where storage is blocked.
 */
import { CURRICULUM_PROGRESS_KEY, LESSONS_KEY } from "@/lib/learner-store/keys";

/** Set on <html> when the lesson being opened has a section to resume at. */
export const LESSON_RESUME_ATTRIBUTE = "data-lesson-resume";

export function lessonResumeScript(lessonPath: string): string {
  const [moduleId, slug] = lessonPath.split("/").slice(-2);
  const data = JSON.stringify({ log: LESSONS_KEY, legacy: CURRICULUM_PROGRESS_KEY, path: lessonPath, m: moduleId, l: slug }).replace(/</g, "\\u003c");
  return (
    `(function(){try{var d=${data},s=window.localStorage,a=JSON.parse(s.getItem(d.log)||"null"),p=JSON.parse(s.getItem(d.legacy)||"null"),` +
    `v=a&&a.data&&a.data.lessons&&a.data.lessons[d.path],q=v&&v.section,e=p&&p[d.m];` +
    `if(q&&q.id&&q.text&&!(e&&e.completedLessons&&e.completedLessons.indexOf(d.l)>=0))document.documentElement.setAttribute(${JSON.stringify(LESSON_RESUME_ATTRIBUTE)},"")}catch(err){}})();`
  );
}
