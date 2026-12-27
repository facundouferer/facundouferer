import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

async function assertRoadmapWiredBetweenHeaderAndLessons(file) {
	const content = await readFile(file, 'utf8');

	assert.match(content, /import CourseRoadmap from ['"].*CourseRoadmap\.astro['"]/);
	assert.match(content, /resolveRoadmap/);

	const headerIndex = content.indexOf('course-header');
	const roadmapIndex = content.indexOf('<CourseRoadmap');
	const lessonsIndex = content.indexOf('lessons-section');

	assert.notEqual(headerIndex, -1, `${file}: missing course-header`);
	assert.notEqual(roadmapIndex, -1, `${file}: missing <CourseRoadmap usage`);
	assert.notEqual(lessonsIndex, -1, `${file}: missing lessons-section`);
	assert.ok(headerIndex < roadmapIndex, `${file}: CourseRoadmap must come after .course-header`);
	assert.ok(roadmapIndex < lessonsIndex, `${file}: CourseRoadmap must come before .lessons-section`);
}

test('Spanish course page renders CourseRoadmap between the header and the lessons section', async () => {
	await assertRoadmapWiredBetweenHeaderAndLessons('src/pages/cursos/[course]/index.astro');
});

test('English course page renders CourseRoadmap between the header and the lessons section', async () => {
	await assertRoadmapWiredBetweenHeaderAndLessons('src/pages/en/courses/[course]/index.astro');
});

test('both course pages place the game and the roadmap in a sidebar beside the lessons, for every course', async () => {
	for (const file of ['src/pages/cursos/[course]/index.astro', 'src/pages/en/courses/[course]/index.astro']) {
		const content = await readFile(file, 'utf8');
		const aside = content.slice(content.indexOf('class="course-aside"'), content.indexOf('class="lessons-section"'));
		assert.ok(content.includes('class="course-layout"'), `${file}: missing the shared layout`);
		assert.ok(aside.includes('<TriviaCta') && aside.includes('<CourseRoadmap'), `${file}: the sidebar holds both blocks`);
	}
	const css = await readFile('src/styles/global.css', 'utf8');
	assert.match(css, /\.course-aside \{\n\t\tgrid-column: 2; position: sticky;/);
});

test('both course pages group the lesson cards under the roadmap modules', async () => {
	for (const file of ['src/pages/cursos/[course]/index.astro', 'src/pages/en/courses/[course]/index.astro']) {
		const content = await readFile(file, 'utf8');
		assert.match(content, /getLessonModules\(roadmap\)/);
		assert.match(content, /class="lesson-module"/);
		assert.match(content, /cardHeading="h4"/, `${file}: card titles sit below the module heading`);
	}
});

test('the course level is shown in the language of the page', async () => {
	const es = JSON.parse(await readFile('src/i18n/es.json', 'utf8'));
	const en = JSON.parse(await readFile('src/i18n/en.json', 'utf8'));
	assert.equal(es.courses.levels.Beginner, 'Principiante');
	assert.equal(en.courses.levels.Beginner, 'Beginner');
	assert.deepEqual(Object.keys(es.courses.levels), Object.keys(en.courses.levels));
});
