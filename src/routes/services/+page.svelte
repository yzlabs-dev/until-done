<script lang="ts">
	import { cardGlow } from '#lib/actions/cardGlow.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { services } from '#lib/content.js';
</script>

<Seo
	title="Services"
	path="/services"
	description="Custom web apps with payment gateways, WhatsApp and workflow automation, and internal tools — built by Until Done."
/>

<PageHero
	index="Services"
	eyebrow="What we do"
	lede="From the customer-facing app to the internal tools behind it, we build software that removes friction and keeps running."
>
	{#snippet title()}Software that <em class="serif">ships.</em>{/snippet}
</PageHero>

<section class="section">
	<div class="container service-list">
		{#each services as service (service.id)}
			<article id={service.id} class="service-detail reveal">
				<div class="detail-copy">
					<p class="eyebrow"><span class="eyebrow-index">{service.number}</span>{service.name}</p>

					{#if service.id === 'web-apps'}
						<h2 class="detail-title">Web apps that do the <em class="serif">whole job.</em></h2>
					{:else if service.id === 'automation'}
						<h2 class="detail-title">Put the busywork on <em class="serif">autopilot.</em></h2>
					{:else}
						<h2 class="detail-title">When off-the-shelf <em class="serif">doesn't fit.</em></h2>
					{/if}

					<p class="detail-lede">{service.pageLede}</p>

					<h3 class="mini-heading">What you get</h3>
					<ul class="check-list">
						{#each service.deliverables as item (item)}
							<li><Icon name="check" size={16} />{item}</li>
						{/each}
					</ul>
				</div>

				<aside class="card detail-panel" use:cardGlow>
					<span class="panel-icon"><Icon name={service.icon} size={24} /></span>
					<h3 class="panel-title">Typical builds</h3>
					<ul class="panel-list">
						{#each service.typicalBuilds as build (build)}
							<li>{build}</li>
						{/each}
					</ul>
					<a class="text-link panel-link" href="/contact">
						Talk about this
						<Icon name="arrow" class="icon-arrow" size={16} />
					</a>
				</aside>
			</article>
		{/each}

		<div class="card not-sure reveal" use:cardGlow>
			<div>
				<p class="eyebrow">Not sure where you fit?</p>
				<h2 class="not-sure-title">Tell us what's slowing you down.</h2>
			</div>
			<p class="not-sure-copy">
				You don't need to know whether you need an app, an automation or both. Describe the
				problem in plain language — we'll figure out the right shape together.
			</p>
			<a class="btn btn-primary not-sure-btn" href="/contact">
				Start a conversation
				<Icon name="arrow" class="icon-arrow" />
			</a>
		</div>
	</div>
</section>

<CtaBand />

<style>
	.service-list {
		display: grid;
		gap: clamp(3.5rem, 7vw, 6rem);
	}

	.service-detail {
		display: grid;
		gap: clamp(2rem, 4vw, 3.5rem);
		align-items: start;
	}

	@media (min-width: 900px) {
		.service-detail {
			grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
		}
	}

	.detail-copy {
		display: grid;
		justify-items: start;
		gap: 1rem;
	}

	.detail-title {
		font-size: clamp(2.1rem, 4.4vw, 3.3rem);
		font-weight: 700;
		line-height: 0.99;
		letter-spacing: -0.04em;
		text-wrap: balance;
	}

	.detail-lede {
		max-inline-size: 58ch;
		color: var(--text-muted);
		font-size: clamp(1.02rem, 1.4vw, 1.12rem);
		line-height: 1.65;
		text-wrap: pretty;
	}

	.mini-heading {
		margin-block-start: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.check-list {
		display: grid;
		gap: 0.6rem;
	}

	.check-list li {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		color: var(--text-muted);
		font-size: 0.98rem;
		line-height: 1.5;
	}

	.check-list :global(svg) {
		flex-shrink: 0;
		margin-block-start: 0.2rem;
		color: var(--accent);
	}

	.detail-panel {
		gap: 0.9rem;
		padding: clamp(1.4rem, 2.5vw, 2rem);
	}

	@media (min-width: 900px) {
		.detail-panel {
			position: sticky;
			inset-block-start: calc(var(--header-h) + 2rem);
		}
	}

	.panel-icon {
		display: grid;
		place-items: center;
		inline-size: 46px;
		block-size: 46px;
		border: 1px solid var(--border);
		border-radius: 12px;
		background: rgba(216, 255, 62, 0.08);
		color: var(--accent);
	}

	.panel-title {
		font-size: 1.2rem;
		font-weight: 650;
		letter-spacing: -0.02em;
	}

	.panel-list {
		display: grid;
		gap: 0.55rem;
	}

	.panel-list li {
		position: relative;
		padding-inline-start: 1rem;
		color: var(--text-muted);
		font-size: 0.94rem;
		line-height: 1.5;
	}

	.panel-list li::before {
		content: '';
		position: absolute;
		inset-inline-start: 0;
		inset-block-start: 0.58em;
		inline-size: 5px;
		block-size: 5px;
		border-radius: 1px;
		background: var(--accent);
	}

	.panel-link {
		align-self: flex-start;
		margin-block-start: 0.4rem;
	}

	.not-sure {
		--glass-border-accent: rgba(216, 255, 62, 0.46);
		--glass-glow: rgba(216, 255, 62, 0.4);
		display: grid;
		gap: 1.1rem;
		padding: clamp(1.6rem, 3.5vw, 2.75rem);
	}

	@media (min-width: 880px) {
		.not-sure {
			grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr) auto;
			align-items: center;
			gap: 2.25rem;
		}
	}

	.not-sure-title {
		margin-block-start: 0.6rem;
		font-size: clamp(1.6rem, 3vw, 2.2rem);
		font-weight: 650;
		letter-spacing: -0.03em;
		line-height: 1.05;
	}

	.not-sure-copy {
		color: var(--text-muted);
		font-size: 0.98rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.not-sure-btn {
		justify-self: start;
	}

	@media (min-width: 880px) {
		.not-sure-btn {
			justify-self: end;
		}
	}
</style>
