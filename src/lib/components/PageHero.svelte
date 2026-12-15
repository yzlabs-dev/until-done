<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		index?: string;
		eyebrow: string;
		title: Snippet;
		lede?: string;
	}

	let { index, eyebrow, title, lede }: Props = $props();
</script>

<section class="page-hero">
	<div class="container">
		<p class="eyebrow hero-enter" style="--enter-delay: 0">
			{#if index}<span class="eyebrow-index">{index}</span>{/if}{eyebrow}
		</p>
		<h1 class="page-hero-title hero-enter" style="--enter-delay: 1">
			{@render title()}
		</h1>
		{#if lede}
			<p class="page-hero-lede hero-enter" style="--enter-delay: 2">{lede}</p>
		{/if}
	</div>
</section>

<style>
	.page-hero {
		position: relative;
		overflow: clip;
		padding-block: clamp(3.75rem, 8vw, 6.5rem) clamp(3rem, 6vw, 5rem);
		border-block-end: 1px solid var(--border);
	}

	.page-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(245, 242, 234, 0.045) 1px, transparent 1px),
			linear-gradient(90deg, rgba(245, 242, 234, 0.045) 1px, transparent 1px);
		background-size: 64px 64px;
		-webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.55), transparent 88%);
		mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.55), transparent 88%);
		pointer-events: none;
	}

	.page-hero::after {
		content: '';
		position: absolute;
		inline-size: 30rem;
		block-size: 30rem;
		inset-block-start: -18rem;
		inset-inline-end: -10rem;
		background: radial-gradient(circle, rgba(216, 255, 62, 0.12), transparent 65%);
		pointer-events: none;
	}

	.page-hero .container {
		position: relative;
		z-index: 1;
		display: grid;
		gap: 1.15rem;
		justify-items: start;
	}

	.page-hero-title {
		max-inline-size: 19ch;
		font-size: clamp(2.8rem, 7vw, 5.75rem);
		font-weight: 700;
		line-height: 0.94;
		letter-spacing: -0.045em;
		text-wrap: balance;
	}

	.page-hero-lede {
		max-inline-size: 60ch;
		margin-block-start: 0.2rem;
		color: var(--text-muted);
		font-size: clamp(1.05rem, 1.6vw, 1.22rem);
		line-height: 1.62;
		text-wrap: pretty;
	}
</style>
