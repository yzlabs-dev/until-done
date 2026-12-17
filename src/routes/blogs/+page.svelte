<script lang="ts">
	import { cardGlow } from '#lib/actions/cardGlow.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const posts = $derived(data.posts);
</script>

<Seo
	title="Blog"
	path="/blogs"
	description="Notes from Until Done on custom web apps, workflow automation, internal tools and shipping software that fits."
/>

<PageHero
	index="Blog"
	eyebrow="Notes & ideas"
	lede="Writing about custom software, automation and the practical work of building until done."
>
	{#snippet title()}Notes from the <em class="serif">build.</em>{/snippet}
</PageHero>

<section class="section">
	<div class="container">
		<div class="blog-grid">
			{#each posts as post (post.slug)}
				<article class="card card-hover blog-card reveal" use:cardGlow>
					<div class="blog-meta">
						{#each post.tags as tag (tag)}
							<span class="chip chip-accent">{tag}</span>
						{/each}
						<span class="blog-date">{post.date} · {post.readTime}</span>
					</div>
					<h2 class="blog-title">{post.title}</h2>
					<p class="blog-excerpt">{post.excerpt}</p>
					<a class="text-link" href={`/blogs/${post.slug}`}>
						Read post
						<Icon name="arrow" class="icon-arrow" size={16} />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<CtaBand />

<style>
	.blog-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
		gap: 1rem;
	}

	.blog-card {
		gap: 0.85rem;
		padding: clamp(1.4rem, 2.6vw, 1.9rem);
	}

	.blog-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
	}

	.blog-date {
		color: var(--text-faint);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.blog-title {
		font-size: clamp(1.45rem, 2.4vw, 1.85rem);
		font-weight: 680;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.blog-excerpt {
		color: var(--text-muted);
		font-size: 0.98rem;
		line-height: 1.65;
		text-wrap: pretty;
	}

	.blog-card .text-link {
		margin-block-start: auto;
		padding-block-start: 0.35rem;
	}
</style>
