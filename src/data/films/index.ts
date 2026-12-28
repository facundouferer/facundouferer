import type { Film } from './types';
import { film as pythonBucles } from './python/bucles.ts';

/** Lesson films drawn by `src/components/films/LessonFilm.astro`, in course order. */
export const films: Film[] = [pythonBucles];
