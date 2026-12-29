/* ==========================================================================
   The Retro Portfolio Machine — behaviour
   ========================================================================== */
(() => {
	'use strict';

	const CONTACT_URL = 'https://www.linkedin.com/in/nicoleyj/';
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');

	// Contact links all go to LinkedIn, in a new tab
	document.querySelectorAll('.js-contact').forEach((a) => {
		a.href = CONTACT_URL;
		a.target = '_blank';
		a.rel = 'noopener noreferrer';
	});

	/* ------------------------------------------------------------------
	   The screen: a small typewriter that can be interrupted
	   ------------------------------------------------------------------ */
	const STORY = [
		['HELLO', "Hi, I'm Yu-Jou.", 'Most people call me Nicole.'],
		['ABOUT', 'I build AI products.', 'Frontend developer in Barcelona.'],
		['WORK', '7 years shipping.', 'Websites for BenQ and Supermicro.'],
		['PROJECT', 'Project: TRACE', 'An AI agent that checks the shelf.'],
		['PROJECT', 'Project: This one', 'A retro machine that types my story.'],
		['PROCESS', 'Idea → website.', 'Explore, prototype, build, ship.'],
		['CONTACT', 'Got an idea?', 'Say hi on LinkedIn.'],
	];

	const tagEl = document.getElementById('screen-tag');
	const headEl = document.getElementById('screen-head');
	const detailEl = document.getElementById('screen-detail');

	let run = 0;        // bump to cancel whatever is typing
	let storyIndex = 0;
	let mode = 'story'; // 'story' | 'explore' | 'you'

	const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
	const rand = (a, b) => a + Math.random() * (b - a);

	function show(tag, head, detail) {
		tagEl.textContent = tag;
		headEl.textContent = head;
		detailEl.textContent = detail;
	}

	// Types `text` into `el`; returns false if cancelled
	async function typeInto(el, text, id, speed) {
		const chars = [...text];
		for (let i = 0; i < chars.length; i++) {
			if (id !== run) return false;
			el.textContent += chars[i];
			await sleep(speed(chars[i]));
		}
		return id === run;
	}

	async function erase(el, id, ms) {
		while (el.textContent.length) {
			if (id !== run) return false;
			el.textContent = [...el.textContent].slice(0, -1).join('');
			await sleep(ms);
		}
		return id === run;
	}

	async function playStory() {
		const id = ++run;
		mode = 'story';
		while (id === run) {
			const [tag, head, detail] = STORY[storyIndex % STORY.length];
			storyIndex++;
			if (reduced.matches) {
				show(tag, head, detail);
				await sleep(4000);
				continue;
			}
			show(tag, '', '');
			if (!(await typeInto(headEl, head, id, (c) => rand(110, 200) + (c === ' ' ? 160 : 0)))) return;
			await sleep(260);
			if (!(await typeInto(detailEl, detail, id, () => rand(22, 40)))) return;
			await sleep(2800);
			if (id !== run) return;
			detailEl.textContent = '';
			if (!(await erase(headEl, id, 45))) return;
			await sleep(380);
		}
	}

	async function explore(key) {
		const id = ++run;
		mode = 'explore';
		const name = key.dataset.name;
		const desc = key.dataset.desc;
		if (reduced.matches) return show('EXPLORE', name, desc);
		show('EXPLORE', '', '');
		if (!(await typeInto(headEl, name, id, () => 42))) return;
		await typeInto(detailEl, desc, id, () => 16);
	}

	/* ------------------------------------------------------------------
	   Keycaps: hover / focus explores, leaving resumes the story
	   ------------------------------------------------------------------ */
	const keys = [...document.querySelectorAll('.key')];
	const device = document.getElementById('device');
	let leaveTimer = 0;
	let pointerOnDevice = false;

	function resumeSoon() {
		clearTimeout(leaveTimer);
		leaveTimer = setTimeout(() => {
			const focusedKey = document.activeElement && document.activeElement.classList.contains('key');
			if (mode === 'explore' && !focusedKey && !keys.some((k) => k.matches(':hover'))) playStory();
		}, 350);
	}

	keys.forEach((key) => {
		key.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearTimeout(leaveTimer); explore(key); } });
		key.addEventListener('pointerleave', resumeSoon);
		key.addEventListener('focus', () => { clearTimeout(leaveTimer); explore(key); });
		key.addEventListener('blur', resumeSoon);
	});
	device.addEventListener('pointerenter', () => { pointerOnDevice = true; });
	device.addEventListener('pointerleave', () => { pointerOnDevice = false; });

	/* ------------------------------------------------------------------
	   Dialogs: one <dialog>, filled from a <template>
	   ------------------------------------------------------------------ */
	const dialog = document.getElementById('dialog');
	const body = document.getElementById('dialog-body');
	let opener = null;

	function openDialog(name, from) {
		const tpl = document.getElementById('tpl-' + name);
		if (!tpl) return;
		opener = from || document.activeElement;
		body.replaceChildren(tpl.content.cloneNode(true));
		dialog.showModal();
		dialog.querySelector('.dialog__close').focus();
	}
	function closeDialog() { if (dialog.open) dialog.close(); }

	dialog.addEventListener('close', () => {
		if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
		opener = null;
	});
	document.getElementById('dialog-close').addEventListener('click', closeDialog);
	// A click on the backdrop lands on the <dialog> itself, not the card
	dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDialog(); });

	document.querySelectorAll('[data-dialog]').forEach((el) => {
		el.addEventListener('click', () => {
			if (el.classList.contains('key')) explore(el);
			openDialog(el.dataset.dialog, el);
		});
	});

	/* ------------------------------------------------------------------
	   Real keyboard typing
	   ------------------------------------------------------------------ */
	let typed = '';
	let idleTimer = 0;
	let lastTyped = 0;

	// Only capture typing while the machine is on screen. Further down the page,
	// Space and the other keys go back to scrolling the page as normal.
	let machineVisible = true;
	if ('IntersectionObserver' in window) {
		new IntersectionObserver(([entry]) => { machineVisible = entry.isIntersecting; }, { threshold: 0.35 })
			.observe(device);
	}

	function press(key) {
		key.classList.add('is-down');
		setTimeout(() => key.classList.remove('is-down'), 140);
	}
	function pressLetter(letter) {
		keys.filter((k) => k.dataset.letter === letter).forEach(press);
	}

	// The key Enter will open, or null. One letter picks its key. Letters with
	// more than one key (the three Os) cycle: "o" Origin story, "oo" Off-screen,
	// "ooo" Let's talk, then round again.
	function keysFor(letter) { return keys.filter((k) => k.dataset.letter === letter); }
	function typedKey() {
		const letters = [...typed.toLowerCase()];
		if (!letters.length || letters.some((l) => l !== letters[0])) return null;
		const matches = keysFor(letters[0]);
		if (!matches.length || (letters.length > 1 && matches.length === 1)) return null;
		return matches[(letters.length - 1) % matches.length];
	}
	function keyName(key) { return key.querySelector('.key__cap').textContent.replace('↵', '').trim(); }

	// onControl: focus is on a link or button, so Enter would go to that
	// instead. Don't promise a shortcut that won't happen.
	function showTyped(onControl) {
		run++; // stop the story
		mode = 'you';
		lastTyped = Date.now();
		const key = onControl ? null : typedKey();
		let hint = "You're typing on Yu-Jou's keyboard.";
		if (key) {
			hint = key.matches('.js-contact') ? 'Press Enter to say hi on LinkedIn'
				: key.matches('a[href^="#"]') ? 'Press Enter to go to ' + keyName(key)
				: 'Press Enter to open ' + keyName(key);
			const matches = keysFor(key.dataset.letter);
			if (matches.length > 1) {
				const next = matches[(matches.indexOf(key) + 1) % matches.length];
				hint += '\nType ' + key.dataset.letter + ' again for ' + keyName(next);
			}
		}
		show('YOU', typed, hint);
		clearTimeout(idleTimer);
		idleTimer = setTimeout(() => {
			typed = '';
			playStory();
		}, key ? 6000 : 3500); // a bit longer to read the hint
	}

	// Enter with exactly one letter typed opens that key, e.g. "r" + Enter opens Résumé.
	function activateTypedKey() {
		const key = typedKey();
		if (!key) return false;
		typed = '';
		clearTimeout(idleTimer);
		press(key);
		playStory();
		key.click(); // a button opens its dialog, the F link scrolls to #featured
		return true;
	}

	document.addEventListener('keydown', (e) => {
		if (dialog.open || !machineVisible) return;
		if (e.metaKey || e.ctrlKey || e.altKey) return;
		const t = e.target;
		if (t.matches && t.matches('input, textarea, select, [contenteditable]')) return;
		const control = t.closest && t.closest('a, button');
		// A machine key keeps focus after its pop-up closes, so a typed letter
		// still wins over it. Any other focused link or button keeps its Enter.
		const onKey = !!control && control.matches('.key');
		const onControl = !!control && !onKey;

		if (e.key === 'Tab') { typed = ''; return; } // moving focus starts fresh

		if (e.key === 'Backspace') {
			if (!typed) return;
			e.preventDefault();
			typed = [...typed].slice(0, -1).join('');
			showTyped(onControl);
			return;
		}
		if (e.key === 'Enter') {
			if (onControl) return; // let links and buttons do their thing
			if (typedKey()) { e.preventDefault(); activateTypedKey(); return; }
			if (onKey) return; // Enter on a focused key presses that key
			e.preventDefault();
			typed = '';
			press(keys[keys.length - 1]);
			showTyped();
			return;
		}
		if (e.key.length !== 1) return; // Tab, arrows, Escape, F-keys…
		if (e.key === ' ' && control) return; // Space presses a focused key or button
		if (e.key === ' ') e.preventDefault(); // don't scroll the page
		typed = [...(typed + e.key)].slice(-28).join('');
		const target = onControl ? null : typedKey();
		if (target) press(target); else pressLetter(e.key.toLowerCase());
		showTyped(onControl);
	});

	/* ------------------------------------------------------------------
	   The typing wave every 10 s: P O R T F O L I O
	   ------------------------------------------------------------------ */
	function waveBlocked() {
		return reduced.matches
			|| document.hidden
			|| dialog.open
			|| pointerOnDevice
			|| mode === 'you'
			|| Date.now() - lastTyped < 3500
			|| (document.activeElement && document.activeElement.classList.contains('key'));
	}

	function wave() {
		if (waveBlocked()) return;
		keys.forEach((key, i) => {
			setTimeout(() => {
				if (dialog.open || pointerOnDevice) return;
				key.classList.remove('is-hop');
				void key.offsetWidth; // restart the animation
				key.classList.add('is-hop');
			}, i * 460);
		});
	}
	keys.forEach((k) => k.addEventListener('animationend', () => k.classList.remove('is-hop')));

	/* ------------------------------------------------------------------
	   Subtle fade-in for the featured section. The hiding class is only
	   added here, so without JavaScript everything is simply visible.
	   ------------------------------------------------------------------ */
	const reveals = document.querySelectorAll('.reveal');
	if (reveals.length && 'IntersectionObserver' in window && !reduced.matches) {
		document.documentElement.classList.add('reveal-on');
		const io = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add('is-in');
				io.unobserve(entry.target); // once is enough
			});
		}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
		reveals.forEach((el) => io.observe(el));
	}

	setTimeout(wave, 1800);
	setInterval(wave, 10000);

	playStory();
})();
