<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import DemoVisual from '#lib/components/DemoVisual.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { demos } from '#lib/content.js';
</script>

<Seo
	title="Work"
	path="/work"
	description="Demo concepts from Until Done: custom order and payment web apps, WhatsApp order desks, and internal ops tools."
/>

<PageHero
	index="Work"
	eyebrow="Demo concepts"
	lede="We're adding real case studies soon. Until then, these demo concepts show how we approach common problems — illustrative builds, not client work."
>
	{#snippet title()}Real thinking, <em class="serif">shown.</em>{/snippet}
</PageHero>

<section class="section">
	<div class="container">
		<div class="demo-notice reveal">
			<span class="chip chip-accent">Demo concepts</span>
			<p>
				These are sample builds we designed to show how we work. They are not client case studies
				— real project stories will land here as they're ready.
			</p>
		</div>

		<div class="work-list">
			{#each demos as demo (demo.id)}
				<article id={demo.id} class="card demo-card reveal">
					<div class="demo-media">
						<DemoVisual visual={demo.visual} />
					</div>

					<div class="demo-copy">
						<p class="eyebrow"><span class="eyebrow-index">{demo.number}</span>Demo concept</p>
						<h2 class="demo-title">{demo.title}</h2>
						<p class="demo-summary">{demo.summary}</p>

						<div class="demo-block">
							<h3 class="mini-heading">The problem it solves</h3>
							<p class="demo-problem">{demo.problem}</p>
						</div>

						<div class="demo-block">
							<h3 class="mini-heading">What the build would include</h3>
							<ul class="check-list">
								{#each demo.includes as item (item)}
									<li><Icon name="check" size={16} />{item}</li>
								{/each}
							</ul>
						</div>

						<ul class="demo-tags" aria-label="Tags">
							{#each demo.tags as tag (tag)}
								<li class="chip">{tag}</li>
							{/each}
						</ul>

						<a class="btn btn-ghost demo-cta" href="/contact">
							Want something like this?
							<Icon name="arrow" class="icon-arrow" size={17} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<CtaBand />

<style>
	.demo-notice {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1rem;
		margin-block-end: clamp(2rem, 4vw, 3rem);
		padding: 1rem 1.2rem;
		border: 1px solid rgba(216, 255, 62, 0.26);
		border-radius: var(--radius-md);
		background: rgba(216, 255, 62, 0.06);
	}

	.demo-notice p {
		flex: 1 1 24rem;
		color: var(--text-muted);
		font-size: 0.92rem;
		line-height: 1.5;
	}

	.work-list {
		display: grid;
		gap: clamp(1.5rem, 3vw, 2.25rem);
	}

	.demo-card {
		display: grid;
		gap: 0;
		padding: clamp(0.85rem, 2vw, 1.25rem);
	}

	@media (min-width: 920px) {
		.demo-card {
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
			gap: clamp(1.5rem, 3vw, 3rem);
			align-items: center;
		}

		.demo-card:nth-child(even) .demo-media {
			order: 2;
		}

		.demo-card:nth-child(even) .demo-copy {
			order: 1;
		}
	}

	.demo-media {
		min-inline-size: 0;
	}

	.demo-copy {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		padding: clamp(0.5rem, 1.5vw, 1.25rem);
	}

	.demo-title {
		font-size: clamp(1.75rem, 3.4vw, 2.5rem);
		font-weight: 700;
		line-height: 1.02;
		letter-spacing: -0.035em;
		text-wrap: balance;
	}

	.demo-summary {
		color: var(--text-muted);
		font-size: 1.02rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.demo-block {
		display: grid;
		gap: 0.45rem;
		margin-block-start: 0.25rem;
	}

	.mini-heading {
		font-family: var(--font-mono);
		font-size: 0.67rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.demo-problem {
		color: var(--text-muted);
		font-size: 0.95rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.check-list {
		display: grid;
		gap: 0.5rem;
	}

	.check-list li {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		color: var(--text-muted);
		font-size: 0.94rem;
		line-height: 1.5;
	}

	.check-list :global(svg) {
		flex-shrink: 0;
		margin-block-start: 0.2rem;
		color: var(--accent);
	}

	.demo-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block-start: 0.2rem;
	}

	.demo-cta {
		align-self: flex-start;
		margin-block-start: 0.55rem;
		min-block-size: 44px;
		padding: 0.6rem 1.1rem;
		font-size: 0.88rem;
	}
</style>
