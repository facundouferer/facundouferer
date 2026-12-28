#!/usr/bin/env node
// Looks at lesson films the way a viewer would. For each film and language it opens the
// player in headless Chrome, freezes every step at two moments (while things move and at
// the end), writes contact sheets, and lists texts that overlap, are covered or are cut.
//
//   node scripts/review-film.mjs bucles-python joins-sql --out <dir> [--lang es,en] [--overview]
//
// `--overview` writes one sheet per film with the last frame of every step.
//
// It needs a running dev server: --base http://localhost:4322 by default. `--path` sets
// the page template, `/animaciones/{slug}` by default (English adds `/en`, unless the
// template has {lang}).
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const option = (name, fallback) => {
	const index = args.indexOf(`--${name}`);
	return index < 0 ? fallback : args.splice(index, 2)[1];
};
const out = resolve(option('out', join(tmpdir(), 'film-review')));
const overview = args.includes('--overview') && !!args.splice(args.indexOf('--overview'), 1);
const langs = option('lang', 'es,en').split(',');
const base = option('base', 'http://localhost:4322');
const path = option('path', '/animaciones/{slug}');
const chrome = option('chrome', process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const slugs = args;
if (slugs.length) await fetch(base).catch(() => {
	console.error(`No dev server answers at ${base}`);
	process.exit(2);
});
if (!slugs.length) {
	console.error('usage: node scripts/review-film.mjs <slug>... --out <dir>');
	process.exit(2);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
await mkdir(out, { recursive: true });
const profile = await mkdtemp(join(tmpdir(), 'film-chrome-'));
const browser = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--mute-audio', 'about:blank'], {
	stdio: ['ignore', 'ignore', 'pipe'],
});
const endpoint = await new Promise((done, fail) => {
	let log = '';
	browser.stderr.on('data', (chunk) => {
		log += chunk;
		const found = log.match(/ws:\/\/\S+/);
		if (found) done(found[0]);
	});
	browser.on('exit', () => fail(new Error(`Chrome closed:\n${log}`)));
});

const socket = new WebSocket(endpoint);
await new Promise((done) => socket.addEventListener('open', done, { once: true }));
let nextId = 0;
const pending = new Map();
socket.addEventListener('message', ({ data }) => {
	const message = JSON.parse(data);
	const waiting = pending.get(message.id);
	if (!waiting) return;
	pending.delete(message.id);
	message.error ? waiting.fail(new Error(message.error.message)) : waiting.done(message.result);
});
const send = (method, params = {}, sessionId) =>
	new Promise((done, fail) => {
		nextId += 1;
		const timer = setTimeout(() => fail(new Error(`${method} did not answer in 20 s`)), 20000);
		const settle = (end) => (value) => {
			clearTimeout(timer);
			end(value);
		};
		pending.set(nextId, { done: settle(done), fail: settle(fail) });
		socket.send(JSON.stringify({ id: nextId, method, params, sessionId }));
	});

async function openTab(width, height) {
	const { targetId } = await send('Target.createTarget', { url: 'about:blank', newWindow: true });
	const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
	const call = (method, params) => send(method, params, sessionId);
	await call('Page.enable');
	await call('Emulation.setFocusEmulationEnabled', { enabled: true });
	await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
	// Other films may be edited while this one is on screen: no hot reload.
	await call('Page.addScriptToEvaluateOnNewDocument', { source: 'window.WebSocket = class { addEventListener() {} send() {} close() {} };' });
	const evaluate = async (expression) => {
		const result = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
		if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? 'evaluation failed');
		return result.result.value;
	};
	return { call, evaluate, close: () => send('Target.closeTarget', { targetId }) };
}

/** Runs in the page: freezes the current step at `part` of its cues and checks its texts. */
function inspect(part) {
	const svg = document.querySelector('svg.lf-canvas');
	const step = document.querySelector('.anim-step.is-active');
	const end = Number(step.dataset.duration);
	for (const animation of document.getAnimations()) {
		if (!animation.effect?.target?.closest?.('.anim-player')) continue;
		animation.pause();
		const timing = animation.effect.getComputedTiming();
		const moment = end * part;
		animation.currentTime = Number.isFinite(timing.endTime) ? Math.min(moment, timing.endTime) : moment;
	}
	const visible = (el) => {
		for (let node = el; node && node !== svg; node = node.parentElement) if (Number(getComputedStyle(node).opacity) < 0.6) return false;
		return true;
	};
	const owner = (el) => el.closest('[data-el]')?.dataset.el ?? 'editor';
	const view = svg.querySelector('.lf-view').getBoundingClientRect();
	const editor = svg.querySelector('.lf-panel').getBoundingClientRect();
	const texts = [...svg.querySelectorAll('text')]
		.filter((el) => el.textContent.trim() && visible(el))
		.map((el) => ({ el, id: owner(el), text: el.textContent.trim(), box: el.getBoundingClientRect(), inCamera: !!el.closest('[data-camera]') }));
	const problems = new Set();
	for (const item of texts) {
		const { box } = item;
		const frame = item.inCamera ? view : editor;
		const outside = box.right < frame.left || box.left > frame.right || box.bottom < frame.top || box.top > frame.bottom;
		if (outside) continue;
		if (box.left < frame.left - 1 || box.right > frame.right + 1 || box.top < frame.top - 1 || box.bottom > frame.bottom + 1) problems.add(`cut by the frame: "${item.text}" (${item.id})`);
		// Painted over by something that is not part of the same element?
		if (item.inCamera) {
			const hits = Array.from({ length: 13 }, (_, i) => 0.04 + i * 0.077).filter((at) => {
				const top = document.elementsFromPoint(box.left + box.width * at, box.top + box.height / 2).find((el) => {
					if (!svg.contains(el) || el.closest('[data-el="fx"]') || !visible(el)) return false;
					const style = getComputedStyle(el);
					if (el === item.el) return true;
					const filled = style.fill !== 'none' && Number(style.fillOpacity) > 0.5;
					const stroked = style.stroke !== 'none' && Number(style.strokeOpacity) > 0.2;
					return el.tagName !== 'text' && (filled || stroked);
				});
				return top && top !== item.el && !item.el.contains(top) && item.el.compareDocumentPosition(top) & Node.DOCUMENT_POSITION_FOLLOWING;
			});
			if (hits.length) problems.add(`covered: "${item.text}" (${item.id})`);
		}
	}
	// The light of the flow must rest beside a text, not on it.
	const light = svg.querySelector('.lf-fx-core');
	if (part > 0.9 && light && visible(light)) {
		const spot = light.getBoundingClientRect();
		const near = spot.width * 0.9;
		for (const { box, id, text, inCamera } of texts)
			if (inCamera && spot.right + near > box.left && spot.left - near < box.right && spot.bottom + near > box.top + 3 && spot.top - near < box.bottom - 3) problems.add(`light on the text: "${text}" (${id})`);
	}
	for (let i = 0; i < texts.length; i += 1) {
		for (let j = i + 1; j < texts.length; j += 1) {
			const a = texts[i];
			const b = texts[j];
			if (a.inCamera !== b.inCamera) continue;
			const w = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
			const h = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
			if (w > 3 && h > 4) problems.add(`overlap: "${a.text}" (${a.id}) and "${b.text}" (${b.id})`);
		}
	}
	const box = svg.getBoundingClientRect();
	const scale = Math.min(box.width / 1280, box.height / 720);
	return {
		title: step.querySelector('.anim-step-title').textContent,
		captions: [...step.querySelectorAll('[data-sub-at]')].map((el) => el.textContent.trim()),
		problems: [...problems],
		clip: { x: box.x + (box.width - 1280 * scale) / 2, y: box.y + (box.height - 720 * scale) / 2, width: 1280 * scale, height: 720 * scale },
	};
}

const MOMENTS = [0.45, 0.999];
const COLUMNS = overview ? 3 : 2;
const SHEET = overview ? 9 : 4;
let found = 0;

try {
	const tab = await openTab(1400, 1000);
	const board = await openTab(overview ? 1950 : 1600, overview ? 1170 : 960);
	for (const slug of slugs) {
		for (const lang of langs) {
			const url =
				base + (path.includes('{lang}') ? path.replace('{lang}', lang) : (lang === 'en' ? '/en' : '') + path).replace('{slug}', slug);
			await tab.call('Page.navigate', { url });
			let steps = 0;
			for (let wait = 0; wait < 80 && !steps; wait += 1) {
				await sleep(250);
				steps = await tab.evaluate(`document.querySelector('[data-anim-player][data-slug="${slug}"][data-ready="true"] svg.lf-canvas') ? document.querySelectorAll('.anim-step').length : 0`).catch(() => 0);
			}
			if (!steps) {
				found += 1;
				console.log(`\n${slug} [${lang}]: the player did not load at ${url}\n${await tab.evaluate('document.body.innerText.slice(0, 1500)')}`);
				continue;
			}
			await tab.evaluate('document.fonts.ready.then(() => true)');
			const shots = [];
			console.log(`\n${slug} [${lang}]`);
			for (let step = 0; step < steps; step += 1) {
				if (step > 0) await tab.evaluate(`document.querySelector('[data-anim-next]').click()`);
				await sleep(60);
				const seen = new Set();
				let info;
				for (const moment of MOMENTS) {
					info = await tab.evaluate(`(${inspect})(${moment})`);
					// Two frames so the paused state is painted.
					await tab.evaluate('new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))');
					if (overview && moment < 0.9) {
						for (const problem of info.problems) seen.add(`mid: ${problem}`);
						continue;
					}
					const { data } = await tab.call('Page.captureScreenshot', { format: 'jpeg', quality: 88, clip: { ...info.clip, scale: 1 } });
					shots.push({ data, label: `${step + 1}. ${info.title} (${Math.round(moment * 100)} %)` });
					for (const problem of info.problems) seen.add(`${moment < 0.9 ? 'mid' : 'end'}: ${problem}`);
				}
				console.log(`  ${step + 1}. ${info.title}`);
				for (const problem of seen) console.log(`     ! ${problem}`);
				found += seen.size;
			}
			for (let sheet = 0; sheet * SHEET < shots.length; sheet += 1) {
				const cells = shots.slice(sheet * SHEET, (sheet + 1) * SHEET);
				const html = `<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(${COLUMNS},1fr);gap:6px;font:14px sans-serif;color:#fff">${cells
					.map((cell) => `<div><img style="width:100%;display:block" src="data:image/jpeg;base64,${cell.data}"><div style="padding:3px 8px">${cell.label}</div></div>`)
					.join('')}</body>`;
				await board.evaluate(`document.open(); document.write(${JSON.stringify(html)}); document.close(); Promise.all([...document.images].map((image) => image.decode())).then(() => true)`);
				const { data } = await board.call('Page.captureScreenshot', { format: 'jpeg', quality: 85 });
				const file = join(out, `${slug}.${lang}.${sheet + 1}.jpg`);
				await writeFile(file, Buffer.from(data, 'base64'));
				console.log(`  sheet ${file}`);
			}
		}
	}
} finally {
	socket.close();
	browser.removeAllListeners('exit');
	browser.kill();
	await sleep(300);
	await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
console.log(found ? `\n${found} possible problems` : '\nNo text problems found');

// Chrome helpers can keep the error pipe open after the browser is gone.
process.exit(0);
