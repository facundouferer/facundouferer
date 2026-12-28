import { draw, enter, exit, l, line, move, pulse, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: a piece of data leaves the program and comes back. It becomes JSON text, is
// read back as an object, lands in a file on disk, and then the program learns to wait
// for slow work without blocking, and to answer when the file is missing or broken.

/** Shows one of the four programs, hiding the previous one. */
const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

export const film: Film = {
	slug: 'archivos-json-y-async-csharp',
	course: 'csharp',
	lesson: 'archivos-json-y-async',
	title: l('El dato que sale y vuelve: archivos y async', 'Data that leaves and returns: files and async'),
	description: l(
		'Un corto en el que un objeto se vuelve texto JSON y regresa, dos líneas quedan en un archivo, dos tareas corren a la vez y un archivo roto tiene respaldo.',
		'A short film where an object becomes JSON text and returns, two lines stay in a file, two tasks run at once and a broken file has a fallback.',
	),
	language: 'csharp',
	programs: [
		{ file: l('ajustes.cs', 'settings.cs'), source: l(`string json = JsonSerializer.Serialize(new Config("oscuro", 14));
Console.WriteLine(json);

var config = JsonSerializer.Deserialize<Config>(json);
Console.WriteLine(config?.Tema);

record Config(string Tema, int Tamanio);`, `string json = JsonSerializer.Serialize(new Settings("dark", 14));
Console.WriteLine(json);

var settings = JsonSerializer.Deserialize<Settings>(json);
Console.WriteLine(settings?.Theme);

record Settings(string Theme, int Size);`) },
		{ file: l('notas.cs', 'notes.cs'), source: l(`string carpeta = "datos";
Directory.CreateDirectory(carpeta);
string ruta = Path.Combine(carpeta, "notas.txt");

File.WriteAllText(ruta, "primera línea\\n");
File.AppendAllText(ruta, "segunda línea\\n");

Console.WriteLine(File.Exists(ruta));
foreach (string linea in File.ReadAllLines(ruta))
{
    Console.WriteLine(linea);
}`, `string folder = "data";
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "notes.txt");

File.WriteAllText(path, "first line\\n");
File.AppendAllText(path, "second line\\n");

Console.WriteLine(File.Exists(path));
foreach (string line in File.ReadAllLines(path))
{
    Console.WriteLine(line);
}`) },
		{ file: l('descargas.cs', 'downloads.cs'), source: l(`Task<string> a = DescargarAsync("A", 300);
Task<string> b = DescargarAsync("B", 100);

string[] resultados = await Task.WhenAll(a, b);
Console.WriteLine(string.Join(", ", resultados));

await File.WriteAllTextAsync("salida.txt", "listo");
Console.WriteLine(await File.ReadAllTextAsync("salida.txt"));

static async Task<string> DescargarAsync(string id, int demora)
{
    await Task.Delay(demora);
    Console.WriteLine($"Terminó {id}");
    return $"resultado {id}";
}`, `Task<string> a = DownloadAsync("A", 300);
Task<string> b = DownloadAsync("B", 100);

string[] results = await Task.WhenAll(a, b);
Console.WriteLine(string.Join(", ", results));

await File.WriteAllTextAsync("output.txt", "done");
Console.WriteLine(await File.ReadAllTextAsync("output.txt"));

static async Task<string> DownloadAsync(string id, int delay)
{
    await Task.Delay(delay);
    Console.WriteLine($"Finished {id}");
    return $"result {id}";
}`) },
		{ file: l('cargar.cs', 'load.cs'), source: l(`    catch (FileNotFoundException)
    {
        return "Sin archivo: uso el tema claro";
    }
    catch (JsonException)
    {
        return "Archivo dañado: uso el tema claro";
    }`, `    catch (FileNotFoundException)
    {
        return "No file: using the light theme";
    }
    catch (JsonException)
    {
        return "Damaged file: using the light theme";
    }`) },
	],
	console: [
		{ id: 'json', row: 0, text: l('{"Tema":"oscuro","Tamanio":14}', '{"Theme":"dark","Size":14}') },
		{ id: 'theme', row: 1, text: l('oscuro', 'dark') },
		{ id: 'exists', row: 0, text: 'True' },
		{ id: 'first', row: 1, text: l('primera línea', 'first line') },
		{ id: 'second', row: 2, text: l('segunda línea', 'second line') },
		{ id: 'done-b', row: 0, text: l('Terminó B', 'Finished B') },
		{ id: 'done-a', row: 1, text: l('Terminó A', 'Finished A') },
		{ id: 'results', row: 2, text: l('resultado A, resultado B', 'result A, result B') },
		{ id: 'ready', row: 3, text: l('listo', 'done') },
		{ id: 'missing', row: 0, text: l('Sin archivo: uso el tema claro', 'No file: using the light theme') },
		{ id: 'broken', row: 1, text: l('Archivo dañado: uso el tema claro', 'Damaged file: using the light theme') },
	],
	scene: [
		// Object to JSON and back
		{ kind: 'track', id: 'ser', points: [[500, 300], [500, 440], [530, 440]], arrow: true },
		{ kind: 'track', id: 'deser', points: [[750, 440], [780, 440], [780, 308]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'obj', x: 500, y: 250, w: 62, d: 30, h: 22, tone: 'flow', name: l('Config', 'Settings'), top: l('oscuro 14', 'dark 14') },
		{ kind: 'box', id: 'copy', x: 780, y: 250, w: 62, d: 30, h: 22, tone: 'violet', name: l('config', 'settings'), top: l('oscuro 14', 'dark 14') },
		{ kind: 'chip', id: 'text', x: 640, y: 490, lines: [l('{"Tema":"oscuro","Tamanio":14}', '{"Theme":"dark","Size":14}')], tone: 'flow', mono: true },

		// The disk
		{ kind: 'shape', id: 'paper', x: 0, y: 0, d: 'M520 270 H716 L760 314 V470 H520 Z M716 270 V314 H760', tone: 'steel', fill: true },
		{ kind: 'text', id: 'path', x: 640, y: 246, text: l('datos/notas.txt', 'data/notes.txt'), look: 'mono' },
		{ kind: 'text', id: 'row1', x: 640, y: 344, text: l('primera línea', 'first line'), look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'row2', x: 640, y: 390, text: l('segunda línea', 'second line'), look: 'mono', tone: 'flow' },
		{ kind: 'orb', id: 'w1', x: 640, y: 170, r: 14, travels: true },
		{ kind: 'orb', id: 'w2', x: 640, y: 170, r: 14, travels: true },
		{ kind: 'orb', id: 'rd', x: 640, y: 440, r: 14, tone: 'violet', travels: true },
		{ kind: 'chip', id: 'keeps', x: 640, y: 530, lines: [l('sigue ahí al cerrar el programa', 'still there after the program closes')], tone: 'violet' },

		// Two tasks at once
		{ kind: 'track', id: 'lane-a', points: [[450, 290], [804, 290]] },
		{ kind: 'track', id: 'lane-b', points: [[450, 400], [568, 400]] },
		{ kind: 'text', id: 'name-a', x: 440, y: 252, text: 'Task a · 300 ms', look: 'mono', align: 'start', tone: 'flow' },
		{ kind: 'text', id: 'name-b', x: 440, y: 362, text: 'Task b · 100 ms', look: 'mono', align: 'start', tone: 'flow' },
		{ kind: 'gate', id: 'all', x: 836, y: 420, height: 170 },
		{ kind: 'text', id: 'all-name', x: 836, y: 444, text: 'WhenAll', look: 'mono', tone: 'violet' },
		{ kind: 'orb', id: 'ta', x: 450, y: 290, r: 17, text: 'A', travels: true },
		{ kind: 'orb', id: 'tb', x: 450, y: 400, r: 17, text: 'B', tone: 'violet', travels: true },
		{ kind: 'box', id: 'res', x: 640, y: 510, w: 62, d: 30, h: 22, tone: 'violet', name: l('resultados', 'results'), top: '[A, B]' },

		// The fallback
		{ kind: 'box', id: 'gone', x: 500, y: 270, w: 66, d: 30, h: 20, tone: 'ghost', top: l('falta.json', 'missing'), label: l('no existe', 'does not exist') },
		{ kind: 'box', id: 'bad', x: 500, y: 430, w: 66, d: 30, h: 20, tone: 'magenta', top: l('roto.json', 'broken'), label: l('no es JSON', 'not JSON') },
		{ kind: 'box', id: 'c1', x: 776, y: 270, w: 62, d: 30, h: 20, tone: 'violet', top: 'catch', front: '1', name: 'FileNotFoundException' },
		{ kind: 'box', id: 'c2', x: 776, y: 430, w: 62, d: 30, h: 20, tone: 'violet', top: 'catch', front: '5', name: 'JsonException' },
		{ kind: 'track', id: 'f1', points: [[572, 270], [708, 270]], tone: 'magenta', look: 'wire', arrow: true },
		{ kind: 'track', id: 'f2', points: [[572, 430], [708, 430]], tone: 'magenta', look: 'wire', arrow: true },
		{ kind: 'chip', id: 'light', x: 640, y: 540, lines: [l('en ambos casos: tema claro', 'either way: the light theme')], tone: 'violet' },
		{ kind: 'chip', id: 'recap', x: 640, y: 616, lines: [l('JsonSerializer convierte · File guarda', 'JsonSerializer converts · File stores'), l('await espera sin bloquear', 'await waits without blocking')], tone: 'flow' },
	],
	anchors: [
		{ id: 'write', x: 640, y: 300 },
		{ id: 'write-2', x: 640, y: 322 },
		{ id: 'below', x: 640, y: 560 },
		{ id: 'end-a', x: 804, y: 290 },
		{ id: 'end-b', x: 568, y: 400 },
	],
	shots: [{ id: 'shot', x: 645, y: 372, zoom: 1.28 }],
	start: 'obj',
	answers: [
		{ question: '¿Qué hace Serialize?', es: 'convierte el objeto en texto JSON', en: 'turns the object into JSON text' },
		{ question: '¿Cómo vuelve el objeto?', es: 'reconstruye un objeto', en: 'rebuilds an object' },
		{ question: '¿Qué diferencia hay entre Write y Append?', es: 'agrega al final', en: 'adds to the end' },
		{ question: '¿Qué hace await?', es: 'sin bloquear', en: 'without blocking' },
		{ question: '¿En qué orden devuelve WhenAll?', es: 'en el orden en que pasaste', en: 'in the order you passed' },
		{ question: '¿Qué pasa si el archivo falla?', es: 'solo capturas los fallos que sabes resolver', en: 'only catch the failures you can handle' },
	],
	chapters: [
		{ id: 'json', label: l('A JSON', 'To JSON') },
		{ id: 'back', label: l('De vuelta', 'Back') },
		{ id: 'disk', label: l('Archivo', 'File') },
		{ id: 'async', label: l('await', 'await') },
		{ id: 'whenall', label: l('WhenAll', 'WhenAll') },
		{ id: 'errors', label: l('Respaldo', 'Fallback') },
	],
	steps: [
		step({
			id: 'serialize',
			chapter: 'json',
			title: l('De objeto a texto', 'From object to text'),
			captions: [
				say('Este objeto de ajustes vive en memoria: al cerrar el programa desaparece.', 'This settings object lives in memory: when the program closes, it is gone.'),
				say('`JsonSerializer.Serialize` convierte el objeto en texto JSON que puedes guardar.', '`JsonSerializer.Serialize` turns the object into JSON text that you can store.'),
			],
			cues: (at) => [
				shot(0, 'shot', 1600),
				enter(300, 'hl'),
				line(300, 7),
				enter(900, 'obj'),
				pulse(2000, 'obj'),
				enter(2600, 'fx'),
				pulse(3800, 'obj'),
				line(at(1), 1),
				draw(at(1) + 300, 'ser', 1000),
				move(at(1) + 400, 'fx', 'a-text', 1200),
				enter(at(1) + 1600, 'text'),
				exit(at(1) + 1900, 'fx'),
				line(at(1) + 2800, 2),
				type(at(1) + 3000, 'json', 1200),
			],
		}),
		step({
			id: 'deserialize',
			chapter: 'back',
			title: l('De texto a objeto', 'From text to object'),
			captions: [
				say('`Deserialize` lee ese texto y reconstruye un objeto del tipo que le pides.', '`Deserialize` reads that text and rebuilds an object of the type you ask for.'),
				say('Desde el nuevo objeto puedes leer el tema, que sigue siendo "oscuro".', 'From the new object you can read the theme, which is still "dark".'),
			],
			cues: (at) => [
				line(0, 4),
				pulse(400, 'text'),
				draw(1100, 'deser', 1000),
				enter(2200, 'copy'),
				pulse(3400, 'copy'),
				pulse(4400, 'text'),
				line(at(1), 5),
				pulse(at(1) + 300, 'copy'),
				type(at(1) + 1200, 'theme', 500),
				pulse(at(1) + 2400, 'copy'),
				pulse(at(1) + 3400, 'obj'),
				pulse(at(1) + 4200, 'copy'),
			],
		}),
		step({
			id: 'write',
			chapter: 'disk',
			title: l('Dejarlo en disco', 'Leaving it on disk'),
			captions: [
				say('`File.WriteAllText` crea el archivo, o reemplaza su contenido, con la primera línea.', '`File.WriteAllText` creates the file, or replaces its contents, with the first line.'),
				say('`AppendAllText` no reemplaza nada: agrega al final la segunda línea.', '`AppendAllText` replaces nothing: it adds to the end the second line.'),
			],
			cues: (at) => [
				exit(0, 'obj', 'copy', 'text', 'ser', 'deser', 'json', 'theme'),
				program(0, 1, 2),
				line(500, 3),
				enter(700, 'paper', 'path'),
				line(1900, 5),
				enter(2000, 'w1'),
				move(2200, 'w1', 'write', 900),
				exit(3200, 'w1'),
				enter(3300, 'row1'),
				pulse(4600, 'row1'),
				line(at(1), 6),
				enter(at(1) + 200, 'w2'),
				move(at(1) + 400, 'w2', 'write-2', 900),
				exit(at(1) + 1400, 'w2'),
				enter(at(1) + 1500, 'row2'),
				pulse(at(1) + 2800, 'row2'),
				pulse(at(1) + 3800, 'row1'),
			],
		}),
		step({
			id: 'read',
			chapter: 'disk',
			title: l('Volver a leerlo', 'Reading it again'),
			captions: [
				say('El archivo existe, y `ReadAllLines` devuelve sus líneas en el mismo orden.', 'The file exists, and `ReadAllLines` returns its lines in the same order.'),
				say('A diferencia de la memoria, esto sigue ahí cuando el programa se cierra.', 'Unlike memory, this is still there after the program closes.'),
			],
			cues: (at) => [
				line(0, 8),
				type(600, 'exists', 300),
				line(1500, 9),
				enter(1700, 'rd'),
				move(1900, 'rd', 'below', 900),
				pulse(2000, 'row1'),
				type(2500, 'first', 600),
				exit(2900, 'rd'),
				line(3400, 11),
				pulse(3600, 'row2'),
				type(3900, 'second', 600),
				enter(at(1), 'keeps'),
				pulse(at(1) + 1200, 'keeps'),
				pulse(at(1) + 2400, 'row1', 'row2'),
				pulse(at(1) + 3600, 'keeps'),
			],
		}),
		step({
			id: 'start',
			chapter: 'async',
			title: l('Empezar sin esperar', 'Start without waiting'),
			captions: [
				say('Una `Task` es un trabajo que termina después: aquí se inician dos, `a` y `b`.', 'A `Task` is work that finishes later: here two are started, `a` and `b`.'),
				say('`await Task.WhenAll` espera a las dos sin bloquear el hilo mientras tanto.', '`await Task.WhenAll` waits for both without blocking the thread meanwhile.'),
			],
			cues: (at) => [
				exit(0, 'paper', 'path', 'row1', 'row2', 'keeps', 'exists', 'first', 'second'),
				program(0, 2, 3),
				line(500, 1),
				draw(700, 'lane-a', 800),
				enter(1200, 'name-a', 'ta'),
				line(2400, 2),
				draw(2600, 'lane-b', 500),
				enter(3000, 'name-b', 'tb'),
				pulse(4400, 'ta', 'tb'),
				line(at(1), 4),
				enter(at(1) + 300, 'all', 'all-name'),
				pulse(at(1) + 1700, 'all'),
				pulse(at(1) + 2800, 'ta'),
				pulse(at(1) + 3600, 'tb'),
				pulse(at(1) + 4400, 'all'),
			],
		}),
		step({
			id: 'whenall',
			chapter: 'whenall',
			title: l('B llega primero', 'B arrives first'),
			captions: [
				say('Las dos avanzan a la vez: `b` espera menos, así que termina primero.', 'Both move at once: `b` waits less, so it finishes first.'),
				say('Aun así, `WhenAll` entrega los resultados en el orden en que pasaste las tareas.', 'Even so, `WhenAll` hands back the results in the order you passed the tasks.'),
			],
			cues: (at) => [
				line(0, 12),
				move(400, 'ta', 'end-a', 4200),
				move(400, 'tb', 'end-b', 1400),
				line(2000, 13),
				type(2100, 'done-b', 500),
				pulse(3200, 'tb'),
				type(4700, 'done-a', 500),
				line(at(1), 4),
				pulse(at(1), 'all'),
				enter(at(1) + 700, 'res'),
				line(at(1) + 2000, 5),
				type(at(1) + 2200, 'results', 900),
				line(at(1) + 3600, 7),
				line(at(1) + 4400, 8),
				type(at(1) + 4600, 'ready', 300),
			],
		}),
		step({
			id: 'fallback',
			chapter: 'errors',
			title: l('Cuando el archivo falla', 'When the file fails'),
			captions: [
				say('Si el archivo no existe, se lanza `FileNotFoundException` y el `catch` responde.', 'If the file does not exist, `FileNotFoundException` is thrown and the `catch` answers.'),
				say('Si existe pero no es JSON válido, se lanza `JsonException` y hay otro respaldo.', 'If it exists but is not valid JSON, `JsonException` is thrown, with another fallback.'),
			],
			cues: (at) => [
				exit(0, 'lane-a', 'lane-b', 'name-a', 'name-b', 'ta', 'tb', 'all', 'all-name', 'res', 'done-b', 'done-a', 'results', 'ready'),
				program(0, 3, 4),
				enter(600, 'gone', 'c1', 'c2'),
				line(1800, 1),
				draw(2000, 'f1', 700),
				pulse(2800, 'c1'),
				line(3400, 3),
				type(3600, 'missing', 1000),
				enter(at(1), 'bad'),
				line(at(1) + 600, 5),
				draw(at(1) + 900, 'f2', 700),
				pulse(at(1) + 1800, 'c2'),
				line(at(1) + 2500, 7),
				type(at(1) + 2700, 'broken', 1200),
				enter(at(1) + 3800, 'light'),
			],
		}),
		step({
			id: 'close',
			chapter: 'errors',
			title: l('Ida y vuelta', 'There and back'),
			captions: [
				say('Solo capturas los fallos que sabes resolver; los demás suben y se ven.', 'You only catch the failures you can handle; the rest travel up and are seen.'),
				say('Con esto el dato se convierte, se guarda, se espera y se recupera con seguridad.', 'With this, data is converted, stored, awaited and recovered safely.'),
			],
			cues: (at) => [
				pulse(200, 'c1'),
				pulse(1100, 'c2'),
				wide(2000),
				exit(2000, 'hl'),
				pulse(3600, 'light'),
				enter(at(1), 'recap'),
				pulse(at(1) + 1200, 'gone'),
				pulse(at(1) + 2200, 'bad'),
				pulse(at(1) + 3200, 'recap'),
			],
		}),
	],
};
