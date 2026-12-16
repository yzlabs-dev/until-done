<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { pricingIncludes, pricingPlans } from '#lib/content.js';
</script>

<Seo
	title="Pricing"
	path="/pricing"
	description="Starting points for working with Until Done: a focused sprint, a full custom build, or an ongoing partner retainer."
/>

<PageHero
	index="Pricing"
	eyebrow="Investment"
	lede="Every project is scoped individually. The tiers below are starting points to help you pick a lane — after a short conversation, we agree on a fixed scope and price before anything is built."
>
	{#snippet title()}Clear starting points. <em class="serif">No surprises.</em>{/snippet}
</PageHero>

<section class="section">
	<div class="container">
		<div class="plans">
			{#each pricingPlans as plan (plan.id)}
				<article class={['card', 'plan-card', 'reveal', { featured: plan.featured }]}>
					<div class="plan-head">
						<div class="plan-title-row">
							<h2 class="plan-name">{plan.name}</h2>
							{#if plan.badge}
								<span class="chip chip-accent">{plan.badge}</span>
							{/if}
						</div>
						<p class="plan-summary">{plan.summary}</p>
					</div>

					<div class="plan-price">
						<span class="plan-amount">{plan.price}</span>
						<span class="plan-cadence">{plan.cadence}</span>
					</div>

					<ul class="plan-features">
						{#each plan.features as feature (feature)}
							<li><Icon name="check" size={15} />{feature}</li>
						{/each}
					</ul>

					<a
						class="btn plan-cta {plan.featured ? 'btn-primary' : 'btn-ghost'}"
						href="/contact"
					>
						{plan.cta}
						<Icon name="arrow" class="icon-arrow" size={17} />
					</a>
				</article>
			{/each}
		</div>

		<p class="pricing-note">
			Prices are shown in INR as starting points. Final quotes depend on scope, integrations and
			timeline — and we always agree on a fixed scope and price before starting.
		</p>
	</div>
</section>

<section class="section section-divider includes-section">
	<div class="container">
		<p class="eyebrow">In every engagement</p>
		<h2 class="includes-title">What you get <em class="serif">regardless</em> of the tier.</h2>
		<ul class="includes-list">
			{#each pricingIncludes as item (item)}
				<li class="card includes-item reveal">
					<Icon name="check" size={17} />
					<span>{item}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<CtaBand />

<style>
	.plans {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
		align-items: stretch;
	}

	@media (max-width: 980px) {
		.plans {
			grid-template-columns: minmax(0, 1fr);
			max-inline-size: 34rem;
			margin-inline: auto;
		}
	}

	.plan-card {
		gap: 1.25rem;
		padding: clamp(1.5rem, 2.6vw, 2rem);
	}

	.plan-card.featured {
		border-color: rgba(216, 255, 62, 0.42);
		background:
			radial-gradient(90% 70% at 50% 0%, rgba(216, 255, 62, 0.1), transparent 60%),
			var(--surface);
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
	}

	.plan-head {
		display: grid;
		gap: 0.6rem;
	}

	.plan-title-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.plan-name {
		font-size: 1.45rem;
		font-weight: 680;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.plan-summary {
		color: var(--text-muted);
		font-size: 0.95rem;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.plan-price {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.4rem 0.65rem;
		padding-block: 1rem;
		border-block: 1px solid var(--border);
	}

	.plan-amount {
		font-size: clamp(2.3rem, 3.6vw, 2.9rem);
		font-weight: 700;
		letter-spacing: -0.045em;
		line-height: 1;
	}

	.plan-card.featured .plan-amount {
		color: var(--accent);
	}

	.plan-cadence {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.plan-features {
		display: grid;
		gap: 0.6rem;
		flex: 1;
		align-content: start;
	}

	.plan-features li {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		color: var(--text-muted);
		font-size: 0.93rem;
		line-height: 1.5;
	}

	.plan-features :global(svg) {
		flex-shrink: 0;
		margin-block-start: 0.2rem;
		color: var(--accent);
	}

	.plan-cta {
		align-self: stretch;
		margin-block-start: 0.25rem;
	}

	.pricing-note {
		max-inline-size: 66ch;
		margin-block-start: clamp(1.75rem, 3vw, 2.5rem);
		color: var(--text-faint);
		font-size: 0.88rem;
		line-height: 1.6;
	}

	.includes-section {
		display: grid;
	}

	.includes-title {
		margin-block-start: 0.9rem;
		max-inline-size: 20ch;
		font-size: clamp(2rem, 4.2vw, 3.1rem);
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.04em;
		text-wrap: balance;
	}

	.includes-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
		margin-block-start: clamp(1.75rem, 3vw, 2.5rem);
	}

	@media (max-width: 720px) {
		.includes-list {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.includes-item {
		flex-direction: row;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem 1.2rem;
		border-radius: var(--radius-md);
		color: var(--text);
		font-size: 0.98rem;
		font-weight: 500;
	}

	.includes-item :global(svg) {
		flex-shrink: 0;
		color: var(--accent);
	}
</style>
