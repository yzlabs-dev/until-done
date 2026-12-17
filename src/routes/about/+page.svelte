<script lang="ts">
	import { cardGlow } from '#lib/actions/cardGlow.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import logo from '#lib/assets/logo.svg';
	import { services, values } from '#lib/content.js';
</script>

<Seo
	title="About"
	path="/about"
	description="Until Done is a small software team building custom web apps and workflow automations — and staying until the job is done."
/>

<PageHero
	index="About"
	eyebrow="Who we are"
	lede="Until Done is a small software team that builds custom web apps and workflow automations for businesses that need software to actually work."
>
	{#snippet title()}Small team. <em class="serif">Stubborn</em> about finishing.{/snippet}
</PageHero>

<section class="section">
	<div class="container story-grid">
		<div class="story-aside reveal">
			<img class="logo-tile story-logo" src={logo} alt="Until Done" width="240" height="240" />
			<p class="story-note">
				“From ‘What If?’ to ‘We Won!!’.”<br />
				<span>— the short version</span>
			</p>
		</div>

		<div class="story-copy reveal">
			<p class="eyebrow">Our name is a promise</p>
			<h2 class="story-title">Most software doesn't fail at the idea. It stalls somewhere <em class="serif">in the middle.</em></h2>
			<div class="story-body">
				<p>
					After the first demo, before the real thing works — that's where projects get stuck,
					handed off, or quietly abandoned. Our name is our answer to that gap: we stay until
					done.
				</p>
				<p>
					We build custom web apps with payment gateways wired in, automate the workflows around
					them, and create internal tools that replace brittle spreadsheets. We keep the team
					small, the communication direct, and the scope honest.
				</p>
				<p>
					Whether you arrive with a clear brief or just a “what if?”, the job is the same:
					understand the real problem, build the right thing, and finish it properly.
				</p>
			</div>
		</div>
	</div>
</section>

<section class="section section-divider">
	<div class="container">
		<SectionHead
			index="Values"
			eyebrow="What we believe"
			lede="Four ideas that shape how we scope, build and hand over software."
		>
			{#snippet title()}How we <em class="serif">operate.</em>{/snippet}
		</SectionHead>

		<div class="value-grid">
			{#each values as value (value.title)}
				<article class="card value-card reveal" use:cardGlow>
					<span class="value-mark" aria-hidden="true"></span>
					<h3>{value.title}</h3>
					<p>{value.text}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section-divider">
	<div class="container where-grid">
		<div>
			<p class="eyebrow">Where we help</p>
			<h2 class="section-title">Three ways we <em class="serif">show up.</em></h2>
		</div>
		<ul class="where-list">
			{#each services as service (service.id)}
				<li>
					<a class="card card-hover where-card" href={`/services#${service.id}`} use:cardGlow>
						<span class="where-icon"><Icon name={service.icon} size={20} /></span>
						<span class="where-text">
							<strong>{service.name}</strong>
							<span>{service.short}</span>
						</span>
						<Icon name="arrow" class="icon-arrow where-arrow" size={18} />
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<CtaBand />

<style>
	.story-grid {
		display: grid;
		gap: clamp(2.25rem, 5vw, 4.5rem);
		align-items: start;
	}

	@media (min-width: 880px) {
		.story-grid {
			grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
		}
	}

	.story-aside {
		display: grid;
		gap: 1.1rem;
		justify-items: start;
	}

	.story-logo {
		inline-size: min(240px, 60vw);
		block-size: auto;
		border-radius: 22px;
		border: 1px solid var(--border-strong);
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
	}

	.story-note {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 1.25rem;
		line-height: 1.35;
		color: var(--text);
	}

	.story-note span {
		font-family: var(--font-mono);
		font-style: normal;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.story-copy {
		display: grid;
		justify-items: start;
		gap: 1.1rem;
	}

	.story-title {
		font-size: clamp(2rem, 4.2vw, 3.25rem);
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.04em;
		text-wrap: balance;
	}

	.story-body {
		display: grid;
		gap: 1rem;
		max-inline-size: 62ch;
		margin-block-start: 0.35rem;
	}

	.story-body p {
		color: var(--text-muted);
		font-size: clamp(1rem, 1.4vw, 1.08rem);
		line-height: 1.7;
		text-wrap: pretty;
	}

	.value-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	@media (max-width: 760px) {
		.value-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.value-card {
		gap: 0.55rem;
		padding: clamp(1.4rem, 2.6vw, 1.9rem);
	}

	.value-mark {
		inline-size: 1.6rem;
		block-size: 3px;
		border-radius: 99px;
		background: var(--accent);
		margin-block-end: 0.4rem;
	}

	.value-card h3 {
		font-size: 1.22rem;
		font-weight: 650;
		letter-spacing: -0.02em;
	}

	.value-card p {
		color: var(--text-muted);
		font-size: 0.96rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.where-grid {
		display: grid;
		gap: clamp(1.75rem, 4vw, 3.5rem);
		align-items: start;
	}

	@media (min-width: 900px) {
		.where-grid {
			grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		}
	}

	.where-grid .section-title {
		margin-block-start: 0.85rem;
	}

	.where-list {
		display: grid;
		gap: 0.75rem;
	}

	.where-card {
		flex-direction: row;
		align-items: center;
		gap: 1rem;
		padding: 1.1rem 1.2rem;
		border-radius: var(--radius-md);
		text-decoration: none;
	}

	.where-icon {
		display: grid;
		place-items: center;
		inline-size: 42px;
		block-size: 42px;
		flex-shrink: 0;
		border: 1px solid var(--border);
		border-radius: 11px;
		background: rgba(216, 255, 62, 0.08);
		color: var(--accent);
	}

	.where-text {
		display: grid;
		gap: 0.25rem;
		flex: 1;
		min-inline-size: 0;
	}

	.where-text strong {
		font-size: 1.05rem;
		font-weight: 650;
		letter-spacing: -0.015em;
	}

	.where-text span {
		color: var(--text-muted);
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.where-card :global(.where-arrow) {
		flex-shrink: 0;
		color: var(--text-muted);
		transition:
			transform 180ms var(--ease-out),
			color 180ms ease;
	}

	.where-card:hover :global(.where-arrow) {
		color: var(--accent);
		transform: translateX(3px);
	}
</style>
