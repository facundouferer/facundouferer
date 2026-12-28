// Joins a learner's saved quiz rows with the site's quiz catalog for the
// "my progress" page. Pure: the catalog is built from content collections at
// build time, the rows come from Supabase in the browser.

// Explicit extension so `node --test` can load this module directly.
import { activityHref } from '../../utils/activityRoutes.ts';
import { buildActivityKey } from './progress.ts';

type Locale = 'es' | 'en';

type CourseEntry = { data: { slug: string; title: string; title_en?: string; technology?: string; published?: boolean } };
type LessonEntry = { data: { course: string; slug: string; title: string; order: number; lang: string; published?: boolean } };
type ActivityEntry = {
	data: {
		course: string;
		lesson: string;
		slug: string;
		title: string;
		order: number;
		lang: string;
		published?: boolean;
		kind: string;
		questions?: unknown[];
	};
};

export type QuizCatalogEntry = {
	key: string;
	courseSlug: string;
	courseTitle: string;
	lessonTitle: string;
	title: string;
	questionCount: number;
	href: string;
};

export type LearnerProgressItem = {
	title: string;
	lessonTitle: string;
	href: string;
	status: 'graded' | 'started';
	score: number | null;
	updatedAt: string | null;
};

export type LearnerCourseProgress = {
	courseSlug: string;
	courseTitle: string;
	totalQuizzes: number;
	gradedCount: number;
	startedCount: number;
	averageScore: number | null;
	items: LearnerProgressItem[];
};

export type LearnerProgress = {
	courses: LearnerCourseProgress[];
};

const isPublished = (entry: { data: { published?: boolean } }): boolean => entry.data.published !== false;

/**
 * Every published quiz, in course, lesson and activity order. Spanish is the
 * reference; the English catalog uses a quiz's translation when it is published.
 */
export function buildQuizCatalog(input: {
	courses: CourseEntry[];
	lessons: LessonEntry[];
	activities: ActivityEntry[];
	locale: Locale;
	withBase: (path: string) => string;
}): QuizCatalogEntry[] {
	const { courses, lessons, activities, locale, withBase } = input;

	const orderedCourses = courses.filter(isPublished).sort((a, b) => {
		const byTechnology = (a.data.technology ?? '').localeCompare(b.data.technology ?? '');
		return byTechnology !== 0 ? byTechnology : a.data.slug.localeCompare(b.data.slug);
	});

	return orderedCourses.flatMap((course) => {
		const courseSlug = course.data.slug;
		const courseTitle = locale === 'en' && course.data.title_en ? course.data.title_en : course.data.title;
		const courseLessons = lessons
			.filter((lesson) => lesson.data.course === courseSlug && lesson.data.lang === 'es' && isPublished(lesson))
			.sort((a, b) => a.data.order - b.data.order);

		return courseLessons.flatMap((lesson) => {
			const localized =
				locale === 'en'
					? lessons.find(
							(candidate) =>
								candidate.data.course === courseSlug &&
								candidate.data.slug === lesson.data.slug &&
								candidate.data.lang === 'en' &&
								isPublished(candidate),
						)
					: undefined;
			const lessonTitle = (localized ?? lesson).data.title;

			return activities
				.filter(
					(activity) =>
						activity.data.kind === 'quiz' &&
						activity.data.course === courseSlug &&
						activity.data.lesson === lesson.data.slug &&
						activity.data.lang === 'es' &&
						isPublished(activity),
				)
				.sort((a, b) => a.data.order - b.data.order)
				.map((activity) => {
					const { slug } = activity.data;
					const translation =
						localized &&
						activities.find(
							(candidate) =>
								candidate.data.kind === 'quiz' &&
								candidate.data.course === courseSlug &&
								candidate.data.lesson === lesson.data.slug &&
								candidate.data.slug === slug &&
								candidate.data.lang === 'en' &&
								isPublished(candidate),
						);
					return {
						key: buildActivityKey(courseSlug, lesson.data.slug, slug),
						courseSlug,
						courseTitle,
						lessonTitle,
						title: (translation ?? activity).data.title,
						questionCount: activity.data.questions?.length ?? 0,
						href: withBase(activityHref(translation ? 'en' : 'es', courseSlug, lesson.data.slug, slug)),
					};
				});
		});
	});
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validScore(value: unknown): number | null {
	return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 10 ? value : null;
}

/** Only courses with at least one saved quiz; items keep catalog order. Rows from the network are validated. */
export function buildLearnerProgress(catalog: QuizCatalogEntry[], rows: unknown[]): LearnerProgress {
	const rowsByKey = new Map<string, Record<string, unknown>>();
	for (const row of rows) {
		if (isRecord(row) && typeof row.activity_key === 'string') rowsByKey.set(row.activity_key, row);
	}

	const courses: LearnerCourseProgress[] = [];
	for (const entry of catalog) {
		let course = courses.find((candidate) => candidate.courseSlug === entry.courseSlug);
		if (!course) {
			course = {
				courseSlug: entry.courseSlug,
				courseTitle: entry.courseTitle,
				totalQuizzes: 0,
				gradedCount: 0,
				startedCount: 0,
				averageScore: null,
				items: [],
			};
			courses.push(course);
		}
		course.totalQuizzes += 1;

		const row = rowsByKey.get(entry.key);
		if (!row) continue;
		const score = validScore(row.score);
		course.items.push({
			title: entry.title,
			lessonTitle: entry.lessonTitle,
			href: entry.href,
			status: score === null ? 'started' : 'graded',
			score,
			updatedAt: typeof row.updated_at === 'string' ? row.updated_at : null,
		});
	}

	for (const course of courses) {
		const scores = course.items.flatMap((item) => (item.score === null ? [] : [item.score]));
		course.gradedCount = scores.length;
		course.startedCount = course.items.length - scores.length;
		course.averageScore =
			scores.length === 0 ? null : Math.round((scores.reduce((sum, value) => sum + value, 0) / scores.length) * 10) / 10;
	}

	return { courses: courses.filter((course) => course.items.length > 0) };
}
