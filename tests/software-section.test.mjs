import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { getPublishedSoftware, getSoftwareBySlug } from '../src/data/software.ts';

test('NAVIGATION includes Software in both Spanish and English', async () => {
	const content = await readFile('src/config/site.ts', 'utf8');
	assert.match(content, /href:\s*'\/software',\s*label:\s*'Software'/);
	assert.match(content, /href:\s*'\/en\/software',\s*label:\s*'Software'/);
});

test('software catalog defines Markdownly with repo and releases URLs', async () => {
	const content = await readFile('src/data/software.ts', 'utf8');
	assert.match(content, /slug:\s*'markdownly'/);
	assert.match(content, /name:\s*'Markdownly'/);
	assert.match(content, /repoUrl:\s*'https:\/\/github\.com\/facundouferer\/markdownly'/);
	assert.match(content, /releasesUrl:\s*'https:\/\/github\.com\/facundouferer\/markdownly\/releases'/);
});

test('software pages exist for catalog and detail in ES and EN', async () => {
	const files = [
		'src/pages/software/index.astro',
		'src/pages/software/[slug].astro',
		'src/pages/en/software/index.astro',
		'src/pages/en/software/[slug].astro',
	];

	for (const file of files) {
		const content = await readFile(file, 'utf8');
		assert.ok(content.length > 0, `${file} should not be empty`);
	}
});

test('Markdownly article exists in both ES and EN with shared slug', async () => {
	const es = await readFile('src/content/articles/markdownly-trabajar-con-ia-sin-ide.es.md', 'utf8');
	const en = await readFile('src/content/articles/markdownly-trabajar-con-ia-sin-ide.en.md', 'utf8');

	assert.match(es, /slug:\s*'markdownly-trabajar-con-ia-sin-ide'/);
	assert.match(es, /lang:\s*'es'/);
	assert.match(es, /https:\/\/github\.com\/facundouferer\/markdownly\/releases/);

	assert.match(en, /slug:\s*'markdownly-trabajar-con-ia-sin-ide'/);
	assert.match(en, /lang:\s*'en'/);
	assert.match(en, /https:\/\/github\.com\/facundouferer\/markdownly\/releases/);
});

test('Markdownly is also listed in projects with its image assets', async () => {
	const project = await readFile('src/content/projects/markdownly.md', 'utf8');
	assert.match(project, /slug:\s*'markdownly'/);
	assert.match(project, /image:\s*'\/img\/projects\/markdownly\.png'/);
	assert.match(project, /liveUrl:\s*'https:\/\/github\.com\/facundouferer\/markdownly\/releases'/);

	await Promise.all([
		access('public/img/software/markdownly-logo.png'),
		access('public/img/software/markdownly-icon.png'),
		access('public/img/software/markdownly/01-diseno.png'),
		access('public/img/software/markdownly/02-diagramas.png'),
		access('public/img/software/markdownly/03-codigo.png'),
		access('public/img/software/markdownly/04-esquema.png'),
		access('public/img/projects/markdownly.png'),
		access('public/img/articles/markdownly.png'),
	]);
});

test('Ceriusblack is published with its links and complete texts in both languages', () => {
	const product = getSoftwareBySlug('ceriusblack');
	assert.ok(product, 'ceriusblack should be in the catalog');
	assert.equal(product.version, '0.3.0');
	assert.equal(product.repoUrl, 'https://github.com/facundouferer/Ceriusblack');
	assert.equal(product.releasesUrl, 'https://github.com/facundouferer/Ceriusblack/releases');
	assert.deepEqual(product.platforms, ['macOS', 'Windows', 'Linux']);
	assert.equal(product.highlights.es.length, product.highlights.en.length);
	assert.ok((product.screenshots?.length ?? 0) >= 6, 'ceriusblack should have at least 6 screenshots');
	assert.match(product.tagline.es, /lenguajes/i);
	assert.match(product.tagline.en, /languages/i);
	assert.equal(product.video?.youtubeId, 'zpNs0GGons4');
	for (const lang of ['es', 'en']) {
		assert.match(product.longDescription[lang], /Clang/, `${lang} should say that running programs needs Clang`);
	}
});

test('every image of the published software exists', async () => {
	for (const product of getPublishedSoftware()) {
		const images = [product.logo, product.icon, ...(product.screenshots ?? []).map((shot) => shot.src)];
		await Promise.all(images.filter(Boolean).map((src) => access(`public${src}`)));
	}
});

test('SoftwareDetail uses full container width matching the software catalog', async () => {
	const detail = await readFile('src/components/SoftwareDetail.astro', 'utf8');
	assert.match(detail, /class="container software-detail"/);
	assert.doesNotMatch(
		detail,
		/\.software-detail\s*\{[^}]*max-width:/s,
		'SoftwareDetail should not narrow .container with a smaller max-width',
	);
});

test('SoftwareDetail renders clickable screenshots with an accessible gallery modal', async () => {
	const detail = await readFile('src/components/SoftwareDetail.astro', 'utf8');
	assert.match(detail, /data-gallery-trigger/);
	assert.match(detail, /<dialog[^>]*data-gallery-dialog/);
	assert.match(detail, /data-gallery-prev/);
	assert.match(detail, /data-gallery-next/);
	assert.match(detail, /data-gallery-close/);
	assert.match(detail, /ArrowLeft/);
	assert.match(detail, /ArrowRight/);
});

test('SoftwareDetail renders an embedded YouTube video when provided', async () => {
	const detail = await readFile('src/components/SoftwareDetail.astro', 'utf8');
	assert.match(detail, /product\.video/);
	assert.match(detail, /youtube-nocookie\.com\/embed\//);
	assert.match(detail, /<iframe/);
});

test('SoftwareDetail shows the first screenshot in the hero preview', async () => {
	const detail = await readFile('src/components/SoftwareDetail.astro', 'utf8');
	assert.match(detail, /software-hero-preview/);
	assert.match(detail, /data-gallery-open="0"/);
});
