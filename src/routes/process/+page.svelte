<script lang="ts">
	import { cardGlow } from '#lib/actions/cardGlow.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { processNeeds, processPrinciples, processSteps } from '#lib/content.js';
</script>

<Seo
	title="Process"
	path="/process"
	description="How Until Done works: from “what if?” to a scoped plan, early working builds, launch, and staying until it's done."
/>

<PageHero
	index="Process"
	eyebrow="How we work"
	lede="A small, direct process designed to keep momentum — and to make sure we don't stop at “good enough”."
>
	{#snippet title()}From “what if” to <em class="serif">“we won.”</em>{/snippet}
</PageHero>

<section class="section">
	<div class="container">
		<ol class="process-list">
			{#each processSteps as step (step.number)}
				<li class="process-item reveal">
					<div class="process-marker" aria-hidden="true"><span>{step.number}</span></div>
					<div class="process-body">
						<p class="eyebrow">Stage {step.number}</p>
						<h2 class="process-name">{step.name}</h2>
						<p class="process-short">{step.short}</p>
						<p class="process-detail">{step.detail}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="section section-divider">
	<div class="container">
		<SectionHead
			index="Principles"
			eyebrow="What you can expect"
			lede="A few rules we hold ourselves to on every project."
		>
			{#snippet title()}Clear rules of <em class="serif">engagement.</em>{/snippet}
		</SectionHead>

		<div class="principle-grid">
			{#each processPrinciples as principle (principle.title)}
				<article class="card principle reveal" use:cardGlow>
					<span class="principle-icon"><Icon name="check" size={16} /></span>
					<h3>{principle.title}</h3>
					<p>{principle.text}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section-divider">
	<div class="container needs-split">
		<div class="needs-head">
			<p class="eyebrow">From your side</p>
			<h2 class="section-title">What we need from <em class="serif">you.</em></h2>
		</div>
		<ul class="check-list needs-list">
			{#each processNeeds as need (need)}
				<li><Icon name="check" size={16} />{need}</li>
			{/each}
		</ul>
	</div>
</section>

<CtaBand />

<style>
	.process-list {
		display: grid;
	}

	.process-item {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: clamp(1.25rem, 3vw, 2.5rem);
		padding-block: clamp(2rem, 4vw, 3.25rem);
		border-block-start: 1px solid var(--border);
	}

	.process-item:last-child {
		border-block-end: 1px solid var(--border);
	}

	.process-marker {
		display: grid;
		place-items: center;
		inline-size: 3.25rem;
		block-size: 3.25rem;
		border: 1px solid rgba(216, 255, 62, 0.4);
		border-radius: 50%;
		background: rgba(216, 255, 62, 0.07);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		letter-spacing: 0.06em;
		color: var(--accent);
	}

	.process-body {
		display: grid;
		justify-items: start;
		gap: 0.7rem;
	}

	.process-name {
		font-size: clamp(2rem, 4.2vw, 3.2rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.04em;
	}

	.process-short {
		font-size: clamp(1.05rem, 1.6vw, 1.2rem);
		font-weight: 550;
		color: var(--text);
		line-height: 1.4;
	}

	.process-detail {
		max-inline-size: 62ch;
		color: var(--text-muted);
		font-size: 1rem;
		line-height: 1.65;
		text-wrap: pretty;
	}

	@media (max-width: 560px) {
		.process-item {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.1rem;
		}
	}

	.principle-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	@media (max-width: 760px) {
		.principle-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.principle {
		gap: 0.55rem;
		padding: clamp(1.3rem, 2.5vw, 1.75rem);
	}

	.principle-icon {
		display: grid;
		place-items: center;
		inline-size: 36px;
		block-size: 36px;
		border-radius: 10px;
		background: rgba(216, 255, 62, 0.1);
		color: var(--accent);
		margin-block-end: 0.25rem;
	}

	.principle h3 {
		font-size: 1.2rem;
		font-weight: 650;
		letter-spacing: -0.02em;
	}

	.principle p {
		color: var(--text-muted);
		font-size: 0.96rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.needs-split {
		display: grid;
		gap: clamp(1.75rem, 4vw, 3.5rem);
		align-items: start;
	}

	@media (min-width: 860px) {
		.needs-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		}
	}

	.needs-head {
		display: grid;
		gap: 0.85rem;
		justify-items: start;
	}

	.check-list {
		display: grid;
		gap: 0.75rem;
	}

	.check-list li {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		color: var(--text-muted);
		font-size: 1rem;
		line-height: 1.55;
	}

	.needs-list li {
		font-size: 1.05rem;
	}

	.check-list :global(svg) {
		flex-shrink: 0;
		margin-block-start: 0.2rem;
		color: var(--accent);
	}
</style>
