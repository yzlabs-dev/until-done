<script lang="ts">
	import { onMount } from 'svelte';

	const AURA_EASE_MS = 150;
	const CORE_EASE_MS = 40;

	let root = $state<HTMLDivElement>();
	let isActive = $state(false);

	onMount(() => {
		if (!root) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const auraEl = root.querySelector<HTMLElement>('.cursor-glow-aura');
		const coreEl = root.querySelector<HTMLElement>('.cursor-glow-core');
		if (!auraEl || !coreEl) return;

		let active = false;
		let raf = 0;
		let lastFrame = 0;
		let targetX = 0;
		let targetY = 0;
		let auraX = 0;
		let auraY = 0;
		let coreX = 0;
		let coreY = 0;

		function placeAura() {
			auraEl!.style.transform = `translate3d(${auraX.toFixed(2)}px, ${auraY.toFixed(2)}px, 0)`;
			coreEl!.style.transform = `translate3d(${coreX.toFixed(2)}px, ${coreY.toFixed(2)}px, 0)`;
		}

		function frame(now: number) {
			const dt = lastFrame ? Math.min(now - lastFrame, 48) : 16.67;
			lastFrame = now;

			const auraK = 1 - Math.exp(-dt / AURA_EASE_MS);
			const coreK = 1 - Math.exp(-dt / CORE_EASE_MS);
			auraX += (targetX - auraX) * auraK;
			auraY += (targetY - auraY) * auraK;
			coreX += (targetX - coreX) * coreK;
			coreY += (targetY - coreY) * coreK;
			placeAura();

			const settled =
				Math.abs(targetX - auraX) < 0.08 &&
				Math.abs(targetY - auraY) < 0.08 &&
				Math.abs(targetX - coreX) < 0.08 &&
				Math.abs(targetY - coreY) < 0.08;

			if (settled) {
				raf = 0;
				lastFrame = 0;
			} else {
				raf = requestAnimationFrame(frame);
			}
		}

		function ensureFrame() {
			if (!raf) {
				lastFrame = 0;
				raf = requestAnimationFrame(frame);
			}
		}

		function onPointerMove(event: PointerEvent) {
			if (event.pointerType === 'touch') return;
			const x = event.clientX;
			const y = event.clientY;

			if (!active) {
				active = true;
				targetX = auraX = coreX = x;
				targetY = auraY = coreY = y;
				placeAura();
				isActive = true;
			} else {
				targetX = x;
				targetY = y;
			}

			ensureFrame();
		}

		function hide() {
			if (!active) return;
			active = false;
			isActive = false;
		}

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		window.addEventListener('blur', hide);
		document.documentElement.addEventListener('pointerleave', hide);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('blur', hide);
			document.documentElement.removeEventListener('pointerleave', hide);
			isActive = false;
		};
	});
</script>

<div class="cursor-glow" class:is-active={isActive} aria-hidden="true" bind:this={root}>
	<span class="cursor-glow-aura"></span>
	<span class="cursor-glow-core"></span>
</div>

<style>
	.cursor-glow {
		position: fixed;
		inset: 0;
		z-index: 0;
		overflow: clip;
		pointer-events: none;
		opacity: 0;
		transition: opacity 280ms ease;
	}

	.cursor-glow.is-active {
		opacity: 1;
	}

	.cursor-glow-aura,
	.cursor-glow-core {
		position: absolute;
		inset-block-start: 0;
		inset-inline-start: 0;
		pointer-events: none;
		will-change: transform;
	}

	.cursor-glow-aura {
		inline-size: 300px;
		block-size: 300px;
		translate: -50% -50%;
		background:
			radial-gradient(circle at 46% 44%, rgba(216, 255, 62, 0.13), transparent 55%),
			radial-gradient(circle at 58% 60%, rgba(155, 232, 210, 0.07), transparent 62%);
	}

	.cursor-glow-core {
		inline-size: 120px;
		block-size: 120px;
		translate: -50% -50%;
		background: radial-gradient(
			circle,
			rgba(216, 255, 62, 0.16),
			rgba(216, 255, 62, 0.04) 42%,
			transparent 72%
		);
	}

	@media (prefers-reduced-motion: reduce), (pointer: coarse) {
		.cursor-glow {
			display: none;
		}
	}
</style>
