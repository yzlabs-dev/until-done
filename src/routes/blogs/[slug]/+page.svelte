<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const post = $derived(data.post);
</script>

<Seo title={post.title} path={`/blogs/${post.slug}`} description={post.excerpt} />

<PageHero index="Blog" eyebrow={`${post.tags.join(' · ')} · ${post.readTime}`} lede={post.excerpt}>
	{#snippet title()}{post.title}{/snippet}
</PageHero>

<section class="section">
	<div class="container post-layout">
		<a class="text-link back-link" href="/blogs">← All posts</a>
		<article class="post-body">
			<p class="post-date">{post.date}</p>
			<div class="post-content">{@html post.html}</div>
		</article>
	</div>
</section>

<CtaBand />

<style>
	.post-layout {
		display: grid;
		justify-items: start;
		gap: 1.75rem;
		max-inline-size: 58rem;
	}

	.post-body {
		display: grid;
		gap: 1.1rem;
		max-inline-size: 64ch;
	}

	.post-date {
		color: var(--text-faint);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.post-content {
		display: grid;
		gap: 1.1rem;
		color: var(--text-muted);
		font-size: clamp(1.02rem, 1.5vw, 1.12rem);
		line-height: 1.75;
		text-wrap: pretty;
	}

	.post-content :global(h2),
	.post-content :global(h3) {
		color: var(--text);
		font-weight: 680;
		letter-spacing: -0.03em;
		line-height: 1.2;
	}

	.post-content :global(h2) {
		margin-block-start: 0.8rem;
		font-size: clamp(1.45rem, 2.4vw, 1.85rem);
	}

	.post-content :global(h3) {
		margin-block-start: 0.5rem;
		font-size: clamp(1.2rem, 2vw, 1.4rem);
	}

	.post-content :global(a) {
		color: var(--accent);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.post-content :global(ul),
	.post-content :global(ol) {
		display: grid;
		gap: 0.45rem;
		padding-inline-start: 1.35rem;
	}

	.post-content :global(ul) {
		list-style: disc;
	}

	.post-content :global(ol) {
		list-style: decimal;
	}

	.post-content :global(blockquote) {
		padding-inline-start: 1rem;
		border-inline-start: 2px solid var(--accent);
		color: var(--text);
	}

	.post-content :global(code) {
		padding: 0.12rem 0.35rem;
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		font-family: var(--font-mono);
		font-size: 0.88em;
	}

	.post-content :global(pre) {
		overflow-x: auto;
		padding: 1rem 1.1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-md);
		background: var(--surface);
	}

	.post-content :global(pre code) {
		padding: 0;
		border: 0;
		background: transparent;
	}
</style>
