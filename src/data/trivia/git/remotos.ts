import type { TriviaQuestion } from '../types.ts';

/** `git` trivia, category `remotos`. Ids: `git-remotos-NNN`. */
export const questions: TriviaQuestion[] = [
	// --- bajar-y-subir-cambios ---
	{
		id: 'git-remotos-001',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: 'En Git, ¿qué es `origin`?',
			en: 'In Git, what is `origin`?',
		},
		options: [
			{ id: 'a', text: { es: 'El alias que se usa por convención para el remoto principal', en: 'The alias conventionally used for the main remote' } },
			{ id: 'b', text: { es: 'La rama principal de tu repositorio local', en: 'The main branch of your local repository' } },
			{ id: 'c', text: { es: 'El primer commit de un repositorio', en: 'The first commit of a repository' } },
			{ id: 'd', text: { es: 'Un archivo de configuración de GitHub', en: 'A GitHub configuration file' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Es un nombre corto para el remoto principal, así no escribes la URL completa cada vez.',
			en: 'It is a short name for the main remote, so you do not type the full URL every time.',
		},
	},
	{
		id: 'git-remotos-002',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué es `origin/main`?',
			en: 'What is `origin/main`?',
		},
		options: [
			{ id: 'a', text: { es: 'La rama `main` del servidor, siempre en tiempo real', en: 'The server `main` branch, always live' } },
			{ id: 'b', text: { es: 'Una foto de dónde estaba `main` en `origin` en tu última comunicación', en: 'A snapshot of where `main` was on `origin` the last time you talked to it' } },
			{ id: 'c', text: { es: 'Una copia de seguridad de tu `main` local', en: 'A backup of your local `main`' } },
			{ id: 'd', text: { es: 'Otro nombre para el comando `git remote`', en: 'Another name for the `git remote` command' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Es una rama de seguimiento remoto: solo se actualiza con `git fetch`, `git pull` o `git push`.',
			en: 'It is a remote-tracking branch: it only updates with `git fetch`, `git pull` or `git push`.',
		},
	},
	{
		id: 'git-remotos-003',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'GitHub acepta la contraseña de tu cuenta para las operaciones de Git por HTTPS.',
			en: 'GitHub accepts your account password for Git operations over HTTPS.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Debes usar un token de acceso personal (o `gh auth login`), no la contraseña de la cuenta.',
			en: 'You must use a personal access token (or `gh auth login`), not your account password.',
		},
	},
	{
		id: 'git-remotos-004',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: 'En `git push -u origin main`, ¿qué hace la opción `-u`?',
			en: 'In `git push -u origin main`, what does the `-u` option do?',
		},
		options: [
			{ id: 'a', text: { es: 'Sube también los archivos sin seguimiento', en: 'It also uploads untracked files' } },
			{ id: 'b', text: { es: 'Fuerza el push aunque sea rechazado', en: 'It forces the push even if rejected' } },
			{ id: 'c', text: { es: 'Deja a tu `main` siguiendo a `origin/main`', en: 'It makes your `main` track `origin/main`' } },
			{ id: 'd', text: { es: 'Actualiza el remoto antes de subir', en: 'It updates the remote before pushing' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: '`-u` (`--set-upstream`) guarda la relación, así después basta con `git push` y `git pull`.',
			en: '`-u` (`--set-upstream`) stores the relation, so afterwards `git push` and `git pull` are enough.',
		},
	},
	{
		id: 'git-remotos-005',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué descarga `git clone <url>`?',
			en: 'What does `git clone <url>` download?',
		},
		options: [
			{ id: 'a', text: { es: 'Solo la última versión de los archivos', en: 'Only the latest version of the files' } },
			{ id: 'b', text: { es: 'Solo la rama `main`, sin historial', en: 'Only the `main` branch, without history' } },
			{ id: 'c', text: { es: 'Solo el historial, sin archivos', en: 'Only the history, without files' } },
			{ id: 'd', text: { es: 'El repositorio completo con todo su historial', en: 'The whole repository with its full history' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'El clon ya trae el remoto `origin` configurado y su `main` siguiendo a `origin/main`.',
			en: 'The clone already has `origin` configured and its `main` tracking `origin/main`.',
		},
	},
	{
		id: 'git-remotos-006',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: '`git fetch` nunca modifica tu rama ni tus archivos.',
			en: '`git fetch` never modifies your branch or your files.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Solo descarga commits y actualiza `origin/main`: es la forma segura de mirar antes de integrar.',
			en: 'It only downloads commits and updates `origin/main`: the safe way to look before integrating.',
		},
	},
	{
		id: 'git-remotos-007',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '`git pull` hace dos pasos seguidos. ¿Cuáles?',
			en: '`git pull` does two steps in a row. Which ones?',
		},
		options: [
			{ id: 'a', text: { es: '`git fetch` y luego un merge de `origin/main`', en: '`git fetch`, then a merge of `origin/main`' } },
			{ id: 'b', text: { es: '`git add` y luego `git commit`', en: '`git add`, then `git commit`' } },
			{ id: 'c', text: { es: '`git push` y luego `git fetch`', en: '`git push`, then `git fetch`' } },
			{ id: 'd', text: { es: '`git stash` y luego `git stash pop`', en: '`git stash`, then `git stash pop`' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Descarga los commits nuevos y los integra en tu rama actual con un merge.',
			en: 'It downloads the new commits and integrates them into your current branch with a merge.',
		},
	},
	{
		id: 'git-remotos-008',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Beto ya subió un commit, pero Ana ve esto. ¿Por qué no aparece la novedad?',
			en: 'Beto already pushed a commit, yet Ana sees this. Why is the news missing?',
		},
		code: `git status
On branch main
Your branch is up to date with 'origin/main'.`,
		codeLanguage: 'bash',
		options: [
			{ id: 'a', text: { es: 'El push de Beto falló sin avisar', en: 'Beto\'s push failed silently' } },
			{ id: 'b', text: { es: 'Su `origin/main` no se actualizó desde la última comunicación', en: 'Her `origin/main` has not been updated since her last contact' } },
			{ id: 'c', text: { es: '`git status` ignora las ramas remotas', en: '`git status` ignores remote branches' } },
			{ id: 'd', text: { es: 'Ana ya tiene el commit de Beto', en: 'Ana already has Beto\'s commit' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`git status` compara con `origin/main`, que es una foto vieja hasta que Ana ejecute `git fetch`.',
			en: '`git status` compares against `origin/main`, an old snapshot until Ana runs `git fetch`.',
		},
	},
	{
		id: 'git-remotos-009',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Beto ve `! [rejected] main -> main (fetch first)` al hacer push. ¿Qué debe hacer?',
			en: 'Beto sees `! [rejected] main -> main (fetch first)` on push. What should he do?',
		},
		options: [
			{ id: 'a', text: { es: 'Forzar el push', en: 'Force the push' } },
			{ id: 'b', text: { es: 'Borrar el remoto y subir de nuevo', en: 'Delete the remote and push again' } },
			{ id: 'c', text: { es: 'Hacer `git pull` y luego `git push`', en: 'Run `git pull`, then `git push`' } },
			{ id: 'd', text: { es: 'Repetir el push hasta que funcione', en: 'Repeat the push until it works' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'El remoto tiene trabajo que Beto no tiene: primero lo integra con `git pull` y después publica.',
			en: 'The remote has work Beto lacks: he integrates it with `git pull` first, then publishes.',
		},
	},
	{
		id: 'git-remotos-010',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Si un push es rechazado, lo correcto es forzarlo para que prevalezca tu versión.',
			en: 'When a push is rejected, the right move is to force it so your version wins.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Forzarlo borraría el trabajo de tu compañero en el remoto; hay que integrar con `git pull`.',
			en: 'Forcing it would wipe your teammate\'s work from the remote; integrate with `git pull` instead.',
		},
	},
	{
		id: 'git-remotos-011',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué lista este comando?',
			en: 'What does this command list?',
		},
		code: `git log --oneline main..origin/main`,
		codeLanguage: 'bash',
		options: [
			{ id: 'a', text: { es: 'Los commits de `main` que no están en `origin/main`', en: 'Commits in `main` that are not in `origin/main`' } },
			{ id: 'b', text: { es: 'Todos los commits de ambas ramas', en: 'All the commits of both branches' } },
			{ id: 'c', text: { es: 'Los archivos que difieren entre las ramas', en: 'The files that differ between the branches' } },
			{ id: 'd', text: { es: 'Los commits de `origin/main` que aún no están en `main`', en: 'Commits in `origin/main` that are not yet in `main`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`main..origin/main` muestra lo que llegó al remoto y todavía no integraste.',
			en: '`main..origin/main` shows what reached the remote and you have not integrated yet.',
		},
	},
	{
		id: 'git-remotos-012',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Por qué se crea el repositorio de GitHub vacío antes del primer push?',
			en: 'Why is the GitHub repository created empty before the first push?',
		},
		options: [
			{ id: 'a', text: { es: 'Un commit inicial de GitHub haría rechazar tu primer push', en: 'An initial GitHub commit would make your first push rejected' } },
			{ id: 'b', text: { es: 'GitHub no deja subir archivos si hay un README', en: 'GitHub does not allow uploads when a README exists' } },
			{ id: 'c', text: { es: 'Para que el repositorio sea privado', en: 'So that the repository is private' } },
			{ id: 'd', text: { es: 'Para que `origin` se configure solo', en: 'So that `origin` configures itself' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Con un primer commit en el remoto, tendría trabajo que tu copia local no tiene.',
			en: 'With a first commit on the remote, it would hold work your local copy does not have.',
		},
	},
	{
		id: 'git-remotos-013',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Por defecto, `git stash` no guarda los archivos nuevos que Git todavía no sigue.',
			en: 'By default, `git stash` does not save new files that Git is not tracking yet.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Para incluirlos hay que usar `git stash -u`.',
			en: 'To include them you need `git stash -u`.',
		},
	},
	{
		id: 'git-remotos-014',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué significa este mensaje de `git status`?',
			en: 'What does this `git status` message mean?',
		},
		code: `git status
On branch main
Your branch and 'origin/main' have diverged,
and have 1 and 1 different commits each, respectively.`,
		codeLanguage: 'bash',
		options: [
			{ id: 'a', text: { es: 'Ambas ramas tienen exactamente los mismos commits', en: 'Both branches have exactly the same commits' } },
			{ id: 'b', text: { es: 'Cada rama tiene un commit que la otra no, y un fast-forward ya no alcanza', en: 'Each branch has a commit the other lacks, so a fast-forward is no longer enough' } },
			{ id: 'c', text: { es: 'El remoto está vacío', en: 'The remote is empty' } },
			{ id: 'd', text: { es: '`main` está atrasada por dos commits', en: '`main` is behind by two commits' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Las ramas divergieron: hay que unirlas con un merge (o decidir otra estrategia).',
			en: 'The branches diverged: they must be joined with a merge (or another strategy).',
		},
	},
	{
		id: 'git-remotos-015',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Ana tiene cambios sin commit solo en `notas.txt`. El pull trae cambios en `README.md`. ¿Qué ocurre?',
			en: 'Ana has uncommitted changes only in `notas.txt`. The pull brings changes to `README.md`. What happens?',
		},
		options: [
			{ id: 'a', text: { es: 'Git aborta con un error', en: 'Git aborts with an error' } },
			{ id: 'b', text: { es: 'Git descarta los cambios de `notas.txt`', en: 'Git discards the `notas.txt` changes' } },
			{ id: 'c', text: { es: 'El pull se completa sin tocar `notas.txt`', en: 'The pull completes without touching `notas.txt`' } },
			{ id: 'd', text: { es: 'Git exige un `git stash` obligatorio', en: 'Git requires a mandatory `git stash`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Solo bloquean los cambios sin commit en archivos que el pull necesita modificar.',
			en: 'Only uncommitted changes in files the pull needs to modify block it.',
		},
	},
	{
		id: 'git-remotos-016',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Al configurar SSH, debes pegar tu clave privada en GitHub.',
			en: 'When setting up SSH, you must paste your private key into GitHub.',
		},
		correctAnswer: false,
		explanation: {
			es: 'La privada nunca sale de tu computadora; a GitHub le das la clave pública.',
			en: 'The private key never leaves your computer; you give GitHub the public key.',
		},
	},
	{
		id: 'git-remotos-017',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué comando registra el remoto con el alias `origin`?',
			en: 'Which command registers the remote under the alias `origin`?',
		},
		options: [
			{ id: 'a', text: { es: '`git push origin <url>`', en: '`git push origin <url>`' } },
			{ id: 'b', text: { es: '`git clone origin <url>`', en: '`git clone origin <url>`' } },
			{ id: 'c', text: { es: '`git fetch origin <url>`', en: '`git fetch origin <url>`' } },
			{ id: 'd', text: { es: '`git remote add origin <url>`', en: '`git remote add origin <url>`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`git remote add` registra el alias; con `git remote -v` verificas la lista.',
			en: '`git remote add` registers the alias; `git remote -v` lets you check the list.',
		},
	},
	{
		id: 'git-remotos-018',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 3,
		kind: 'true-false',
		prompt: {
			es: 'Con cambios sin commit en `README.md`, esta secuencia deja el pull hecho y los cambios de vuelta en el working tree.',
			en: 'With uncommitted changes in `README.md`, this sequence completes the pull and brings the changes back into the working tree.',
		},
		code: `git stash
git pull
git stash pop`,
		codeLanguage: 'bash',
		correctAnswer: true,
		explanation: {
			es: 'El stash limpia el working tree, el pull funciona y `git stash pop` reaplica el cambio.',
			en: 'The stash cleans the working tree, the pull works and `git stash pop` reapplies the change.',
		},
	},
	{
		id: 'git-remotos-019',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué ocurre con `git pull --ff-only` si las ramas divergieron?',
			en: 'What happens with `git pull --ff-only` if the branches diverged?',
		},
		options: [
			{ id: 'a', text: { es: 'Se detiene sin cambiar nada', en: 'It stops without changing anything' } },
			{ id: 'b', text: { es: 'Crea un merge commit', en: 'It creates a merge commit' } },
			{ id: 'c', text: { es: 'Hace un rebase automático', en: 'It rebases automatically' } },
			{ id: 'd', text: { es: 'Descarta tus commits locales', en: 'It discards your local commits' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Es la opción estricta: solo acepta fast-forwards y te deja decidir.',
			en: 'It is the strict option: it only accepts fast-forwards and lets you decide.',
		},
	},
	{
		id: 'git-remotos-020',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Ana ve este mensaje. ¿Qué comando publica su commit?',
			en: 'Ana sees this message. Which command publishes her commit?',
		},
		code: `git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.`,
		codeLanguage: 'bash',
		options: [
			{ id: 'a', text: { es: '`git fetch`', en: '`git fetch`' } },
			{ id: 'b', text: { es: '`git push`', en: '`git push`' } },
			{ id: 'c', text: { es: '`git pull`', en: '`git pull`' } },
			{ id: 'd', text: { es: '`git stash`', en: '`git stash`' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Está adelantada: tiene un commit que el remoto no tiene, y `git push` lo sube.',
			en: 'She is ahead: she has a commit the remote lacks, and `git push` uploads it.',
		},
	},
	{
		id: 'git-remotos-021',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: '`git config --global pull.rebase false` hace que `git pull` una historias divergentes con un merge commit.',
			en: '`git config --global pull.rebase false` makes `git pull` join diverged histories with a merge commit.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Es la opción que usa el curso; rebase se ve en otra lección.',
			en: 'It is the option the course uses; rebase is covered in another lesson.',
		},
	},
	{
		id: 'git-remotos-022',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué carpeta crea este comando?',
			en: 'Which folder does this command create?',
		},
		code: `git clone git@github.com:ana/mi-proyecto.git`,
		codeLanguage: 'bash',
		options: [
			{ id: 'a', text: { es: '`ana`', en: '`ana`' } },
			{ id: 'b', text: { es: '`git`', en: '`git`' } },
			{ id: 'c', text: { es: '`mi-proyecto`', en: '`mi-proyecto`' } },
			{ id: 'd', text: { es: '`origin`', en: '`origin`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Sin carpeta indicada, Git usa el nombre del repositorio.',
			en: 'Without a folder name, Git uses the repository name.',
		},
	},
	{
		id: 'git-remotos-023',
		category: 'remotos',
		lesson: 'bajar-y-subir-cambios',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Al hacer `git stash pop`, el cambio choca con las mismas líneas que llegaron. ¿Qué pasa con la entrada del stash?',
			en: 'On `git stash pop`, the change clashes with the same lines that arrived. What happens to the stash entry?',
		},
		options: [
			{ id: 'a', text: { es: 'Se borra igual', en: 'It is deleted anyway' } },
			{ id: 'b', text: { es: 'Se duplica', en: 'It is duplicated' } },
			{ id: 'c', text: { es: 'Se convierte en commit', en: 'It becomes a commit' } },
			{ id: 'd', text: { es: 'Se conserva en la pila hasta que se descarte', en: 'It is kept in the stack until you drop it' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Git avisa `The stash entry is kept in case you need it again.` tras el conflicto.',
			en: 'Git reports `The stash entry is kept in case you need it again.` after the conflict.',
		},
	},
];
