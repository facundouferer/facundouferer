// Site paths (without the base) of a lesson and its activities, per locale.
// Pure, so `node --test` can load it directly.

export type ActivityLocale = 'es' | 'en';

export function lessonPageHref(locale: ActivityLocale, course: string, lesson: string): string {
	return locale === 'es' ? `/cursos/${course}/${lesson}` : `/en/courses/${course}/${lesson}`;
}

export function activityListHref(locale: ActivityLocale, course: string, lesson: string): string {
	return `${lessonPageHref(locale, course, lesson)}/${locale === 'es' ? 'actividades' : 'activities'}`;
}

export function activityHref(locale: ActivityLocale, course: string, lesson: string, activity: string): string {
	return `${activityListHref(locale, course, lesson)}/${activity}`;
}
