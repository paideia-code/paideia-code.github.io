import type {ReactNode} from 'react';
import type { LearningChapter, LearningLesson } from '@site/src/lib/learning/types';
import StudyIndex, {type StudyIndexItem} from '@site/src/components/StudyIndex';

export function LessonList({ lessons }: { lessons: LearningLesson[] }): ReactNode {
  return <StudyIndex items={lessons} label="Lecciones" />;
}

function chapterItem(chapter: LearningChapter): StudyIndexItem {
  return {
    id: chapter.id,
    title: chapter.title,
    description: chapter.description,
    children: [
      ...(chapter.children ?? []).map(chapterItem),
      ...(chapter.lessons ?? []),
    ],
  };
}

type Props = {
  chapters: LearningChapter[];
  label?: string;
};

export default function CourseProgram({
  chapters,
  label = 'Programa de estudio',
}: Props): ReactNode {
  return (
    <section data-course-program>
      <StudyIndex
        items={chapters.map(chapterItem)}
        label={label}
        numbered
        openFirst
        exclusive
      />
    </section>
  );
}
