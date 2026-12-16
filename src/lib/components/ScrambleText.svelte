<script lang="ts">
	import { onMount, untrack } from 'svelte';

	interface Props {
		text: string;
	}

	let { text }: Props = $props();

	interface ScrambleChar {
		char: string;
		glyph: string | null;
		hidden: boolean;
		cursor: boolean;
	}

	// Retypes left to right through a few random glyphs; the first swap carries a block cursor.
	// The stagger is capped so longer labels still settle in under a second.
	const GLYPHS = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*-_+=;:<>,';
	const STAGGER = 70;
	const SWAPS = 4;
	const HOLD = 70;
	const SETTLE = 30;
	const BUDGET = 900;

	const settled = (char: string): ScrambleChar => ({
		char,
		glyph: null,
		hidden: false,
		cursor: false
	});

	const settledChars = (value: string): ScrambleChar[] => Array.from(value, settled);

	let root: HTMLSpanElement | undefined = $state();
	let chars = $state<ScrambleChar[]>(untrack(() => settledChars(text)));
	let lastText = untrack(() => text);
	let frame = 0;
	let reducedMotion = false;

	const words = $derived.by(() => {
		const out: ScrambleChar[][] = [[]];
		for (const char of chars) {
			if (char.char === ' ') out.push([]);
			else out[out.length - 1].push(char);
		}
		return out;
	});

	function settle() {
		cancelAnimationFrame(frame);
		frame = 0;
		for (const char of chars) {
			char.glyph = null;
			char.hidden = false;
			char.cursor = false;
		}
	}

	function play() {
		cancelAnimationFrame(frame);
		frame = 0;
		if (reducedMotion) {
			settle();
			return;
		}

		const list = chars;
		const step = Math.min(STAGGER, BUDGET / Math.max(1, list.length));
		const slots = new Int32Array(list.length).fill(-1);
		let start: number | undefined;

		const tick = (now: number) => {
			start ??= now;
			const elapsed = now - start;
			let busy = false;

			for (let i = 0; i < list.length; i++) {
				const char = list[i];
				if (char.char === ' ') continue;

				const t = elapsed - (i + 1) * step;
				if (t >= SWAPS * HOLD + SETTLE) {
					if (char.glyph !== null || char.hidden || char.cursor) {
						char.glyph = null;
						char.hidden = false;
						char.cursor = false;
					}
					continue;
				}

				busy = true;
				if (t < 0) {
					if (!char.hidden) {
						char.glyph = null;
						char.hidden = true;
						char.cursor = false;
					}
					continue;
				}

				const slot = Math.min(SWAPS - 1, Math.floor(t / HOLD));
				if (slot !== slots[i]) {
					slots[i] = slot;
					char.glyph = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
					char.hidden = false;
					char.cursor = slot === 0;
				}
			}

			frame = busy ? requestAnimationFrame(tick) : 0;
		};

		frame = requestAnimationFrame(tick);
	}

	// A label change (e.g. locale switch) resets to settled text; the first run is a no-op.
	$effect(() => {
		const next = text;
		if (next === lastText) return;
		lastText = next;
		cancelAnimationFrame(frame);
		frame = 0;
		chars = settledChars(next);
	});

	onMount(() => {
		const target = root?.closest<HTMLElement>('a, button') ?? root?.parentElement;
		if (!target) return;

		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = media.matches;
		const onMotionChange = (event: MediaQueryListEvent) => {
			reducedMotion = event.matches;
			if (reducedMotion) settle();
		};
		const onPointerEnter = (event: PointerEvent) => {
			if (event.pointerType !== 'touch') play();
		};
		const onFocusIn = () => play();

		media.addEventListener('change', onMotionChange);
		target.addEventListener('pointerenter', onPointerEnter);
		target.addEventListener('focusin', onFocusIn);

		return () => {
			media.removeEventListener('change', onMotionChange);
			target.removeEventListener('pointerenter', onPointerEnter);
			target.removeEventListener('focusin', onFocusIn);
			cancelAnimationFrame(frame);
		};
	});
</script>

<span class="scramble" bind:this={root}>
	<span class="sr-only">{text}</span>
	<span class="scramble-visual" aria-hidden="true"
		>{#each words as word, w (w)}<span class="word">{#each word as char, i (i)}<span
						class="char"
						class:is-hidden={char.hidden}
						class:is-cursor={char.cursor}
						data-glyph={char.glyph ?? undefined}>{char.char}</span
					>{/each}</span>{#if w < words.length - 1}{' '}{/if}{/each}</span
	>
</span>

<style>
	.scramble {
		display: inline-block;
		font-kerning: none;
	}

	.sr-only {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}

	.scramble-visual,
	.word {
		display: inline-block;
		white-space: nowrap;
	}

	.char {
		position: relative;
		display: inline-block;
	}

	/* The character keeps its width; its fill goes while a glyph is drawn over it. */
	.char[data-glyph],
	.char.is-hidden {
		-webkit-text-fill-color: transparent;
	}

	.char[data-glyph]::after {
		content: attr(data-glyph);
		position: absolute;
		inset: 0;
		text-align: center;
		-webkit-text-fill-color: currentColor;
	}

	.char.is-cursor::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
		border-radius: 1px;
		background: var(--accent);
	}
</style>
