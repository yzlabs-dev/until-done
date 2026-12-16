<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import Marquee from '#lib/components/Marquee.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import DemoVisual from '#lib/components/DemoVisual.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import logo from '#lib/assets/logo.svg';
	import { demos, processSteps, services } from '#lib/content.js';
</script>

<Seo
	title="Until Done - Digital Solutions | Automation"
	rawTitle
	description="Until Done builds custom web applications, business automation workflows and internal tools designed around the way your business works."
	ogTitle="Until Done | Custom Software & Automation"
	ogDescription="Custom software and automation, built around your business."
	image="/og-image.png"
	path="/"
/>

<section class="hero" aria-labelledby="hero-title">
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="eyebrow hero-enter" style="--enter-delay: 0">Software studio · web apps × automation</p>

			<h1 id="hero-title" class="hero-title">
				<span class="hero-line hero-enter" style="--enter-delay: 1">
					From <em class="serif">“What If?”</em>
				</span>
				<span class="hero-line hero-enter" style="--enter-delay: 2">
					to <span class="hero-won">“We Won!!”</span>
				</span>
				<span class="hero-sub hero-enter" style="--enter-delay: 3">
					We stay <em class="serif">until done</em><span class="hero-dot">.</span>
				</span>
			</h1>

			<p class="hero-lede hero-enter" style="--enter-delay: 4">
				Until Done is a small software team that builds custom web apps with payment gateways —
				and automates the workflows around them, from WhatsApp order desks to the internal tools
				your team runs on.
			</p>

			<div class="hero-actions hero-enter" style="--enter-delay: 5">
				<a class="btn btn-primary" href="/contact">
					Start a project
					<Icon name="arrow" class="icon-arrow" />
				</a>
				<a class="btn btn-ghost" href="/services">Explore services</a>
			</div>
		</div>

		<div class="hero-art hero-enter" style="--enter-delay: 3" aria-hidden="true">
			<div class="hero-frame"></div>
			<div class="hero-logo">
				<img class="logo-tile hero-logo-img" src={logo} alt="" width="360" height="360" />
			</div>
			<div class="hero-chip hero-chip-top">
				<span class="chip-dot"></span>
				Payments wired
			</div>
			<div class="hero-chip hero-chip-bottom">
				<Icon name="check" size={14} />
				Shipped · until done
			</div>
			<div class="hero-status">
				<span class="status-label">Status</span>
				<span class="status-value">Until done<span class="accent">.</span></span>
				<span class="status-bars"><i></i><i></i><i></i><i class="pending"></i></span>
			</div>
		</div>
	</div>
</section>

<Marquee />

<section class="section section-divider">
	<div class="container">
		<SectionHead
			index="01"
			eyebrow="What we do"
			lede="Websites are rarely the whole answer. We build the app, wire the payments, and automate the busywork around it — so the whole thing actually runs."
		>
			{#snippet title()}Software built around <em class="serif">your</em> business.{/snippet}
		</SectionHead>

		<div class="service-grid">
			{#each services as service (service.id)}
				<article class="card card-hover service-card reveal">
					<div class="service-top">
						<span class="service-number">{service.number}</span>
						<span class="service-icon"><Icon name={service.icon} size={22} /></span>
					</div>
					<h3 class="service-name">{service.name}</h3>
					<p class="service-short">{service.short}</p>
					<ul class="service-points">
						{#each service.typicalBuilds.slice(0, 3) as point (point)}
							<li><Icon name="check" size={14} />{point}</li>
						{/each}
					</ul>
					<a class="text-link service-link" href={`/services#${service.id}`}>
						Explore service
						<Icon name="arrow" class="icon-arrow" size={16} />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section-divider">
	<div class="container">
		<SectionHead
			index="02"
			eyebrow="Demo concepts"
			lede="Real case studies are on the way. Until then, these three demo concepts show how we think about common problems — illustrative builds, clearly marked as demos."
		>
			{#snippet title()}What we'd build for <em class="serif">you.</em>{/snippet}
		</SectionHead>

		<div class="work-grid">
			{#each demos as demo (demo.id)}
				<article class="card card-hover work-card reveal">
					<DemoVisual visual={demo.visual} />
					<div class="work-body">
						<div class="work-meta">
							<span class="chip chip-accent">Demo concept</span>
							<span class="work-number">{demo.number}</span>
						</div>
						<h3 class="work-title">{demo.title}</h3>
						<p class="work-summary">{demo.summary}</p>
						<ul class="work-tags" aria-label="Tags">
							{#each demo.tags as tag (tag)}
								<li class="chip">{tag}</li>
							{/each}
						</ul>
						<a class="text-link" href="/contact">
							Talk about this build
							<Icon name="arrow" class="icon-arrow" size={16} />
						</a>
					</div>
				</article>
			{/each}
		</div>

	</div>
</section>

<section class="section section-divider">
	<div class="container">
		<SectionHead
			index="03"
			eyebrow="How we work"
			lede="Not a handoff-and-hope process. Four stages, clear checkpoints, and one promise: we don't call it finished until it works for you."
		>
			{#snippet title()}We stay <em class="serif">until done.</em>{/snippet}
		</SectionHead>

		<ol class="step-grid">
			{#each processSteps as step (step.number)}
				<li class="step-card reveal">
					<div class="step-top">
						<span class="step-num">{step.number}</span>
					</div>
					<h3 class="step-name">{step.name}</h3>
					<p class="step-short">{step.short}</p>
				</li>
			{/each}
		</ol>

		<div class="section-link-row">
			<a class="text-link" href="/process">
				See how the process works
				<Icon name="arrow" class="icon-arrow" size={16} />
			</a>
		</div>
	</div>
</section>

<CtaBand />

<style>
	.hero {
		position: relative;
		overflow: clip;
		padding-block: clamp(2.75rem, 6vw, 5rem) clamp(3rem, 6vw, 4.5rem);
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(245, 242, 234, 0.045) 1px, transparent 1px),
			linear-gradient(90deg, rgba(245, 242, 234, 0.045) 1px, transparent 1px);
		background-size: 64px 64px;
		-webkit-mask-image: radial-gradient(ellipse 85% 75% at 35% 35%, rgba(0, 0, 0, 0.75), transparent 82%);
		mask-image: radial-gradient(ellipse 85% 75% at 35% 35%, rgba(0, 0, 0, 0.75), transparent 82%);
		pointer-events: none;
	}

	.hero::after {
		content: '';
		position: absolute;
		inline-size: 36rem;
		block-size: 36rem;
		inset-block-start: -20rem;
		inset-inline-end: -12rem;
		background: radial-gradient(circle, rgba(216, 255, 62, 0.13), transparent 65%);
		pointer-events: none;
	}

	.hero-grid {
		position: relative;
		z-index: 1;
		display: grid;
		gap: clamp(2.5rem, 5vw, 4rem);
		align-items: center;
	}

	@media (min-width: 940px) {
		.hero-grid {
			grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
		}
	}

	.hero-copy {
		display: grid;
		justify-items: start;
	}

	.hero-title {
		margin-block-start: 1.15rem;
		font-size: clamp(2.25rem, 7.8vw, 5.3rem);
		font-weight: 700;
		line-height: 0.95;
		letter-spacing: -0.05em;
	}

	.hero-line {
		display: block;
		white-space: nowrap;
	}

	.hero-line .serif {
		font-weight: 400;
		letter-spacing: -0.025em;
	}

	.hero-won {
		color: var(--accent);
	}

	.hero-sub {
		display: block;
		margin-block-start: 0.5rem;
		font-size: clamp(1.45rem, 3vw, 2.3rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}

	.hero-sub .serif {
		font-weight: 400;
	}

	.hero-dot {
		color: var(--accent);
	}

	.hero-lede {
		max-inline-size: 54ch;
		margin-block-start: 1.35rem;
		color: var(--text-muted);
		font-size: clamp(1.04rem, 1.5vw, 1.17rem);
		line-height: 1.65;
		text-wrap: pretty;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-block-start: 1.8rem;
	}

	.hero-art {
		position: relative;
		inline-size: 100%;
		max-inline-size: 400px;
		aspect-ratio: 1 / 1;
		justify-self: center;
	}

	.hero-frame {
		position: absolute;
		inset: 7%;
		border: 1px solid rgba(216, 255, 62, 0.42);
		border-radius: 30px;
		rotate: 5deg;
	}

	.hero-frame::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		background: radial-gradient(circle at 50% 50%, rgba(216, 255, 62, 0.12), transparent 70%);
	}

	.hero-logo {
		position: absolute;
		inset: 12%;
		display: grid;
		place-items: center;
		rotate: -3deg;
	}

	.hero-logo-img {
		inline-size: 88%;
		block-size: auto;
		border-radius: 26px;
		border: 1px solid var(--border-strong);
		box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
		background: #000;
	}

	.hero-chip {
		position: absolute;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.6rem 0.85rem;
		border: 1px solid var(--border-strong);
		border-radius: 999px;
		background: rgba(17, 17, 19, 0.94);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		white-space: nowrap;
		color: var(--text);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
	}

	.hero-chip-top {
		inset-block-start: 3%;
		inset-inline-end: 0;
		color: var(--accent);
	}

	.hero-chip-bottom {
		inset-block-end: 30%;
		inset-inline-start: 0;
	}

	.hero-chip-bottom :global(svg) {
		color: var(--accent);
	}

	.hero-status {
		position: absolute;
		inset-block-end: 0;
		inset-inline-end: 4%;
		display: grid;
		gap: 0.35rem;
		min-inline-size: 12.5rem;
		padding: 0.85rem 1rem;
		border: 1px solid var(--border-strong);
		border-radius: 14px;
		background: rgba(13, 13, 15, 0.95);
		box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
	}

	.status-label {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.status-value {
		font-size: 1.05rem;
		font-weight: 650;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}

	.status-bars {
		display: flex;
		gap: 0.3rem;
		margin-block-start: 0.15rem;
	}

	.status-bars i {
		block-size: 4px;
		flex: 1;
		border-radius: 99px;
		background: var(--accent);
	}

	.status-bars i.pending {
		background: rgba(245, 242, 234, 0.16);
	}

	@media (max-width: 939px) {
		.hero-art {
			max-inline-size: 360px;
			justify-self: start;
			margin-block-start: 0.5rem;
		}
	}

	@media (max-width: 520px) {
		.hero-art {
			max-inline-size: 290px;
		}

		.hero-chip {
			padding: 0.5rem 0.65rem;
			font-size: 0.58rem;
		}

		.hero-status {
			min-inline-size: 11rem;
			padding: 0.7rem 0.8rem;
		}
	}

	/* Services */
	.service-grid {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	@media (max-width: 940px) {
		.service-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.service-card {
		gap: 0.85rem;
		padding: clamp(1.4rem, 2.4vw, 1.9rem);
	}

	.service-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.service-number {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--text-faint);
	}

	.service-icon {
		display: grid;
		place-items: center;
		inline-size: 44px;
		block-size: 44px;
		border: 1px solid var(--border);
		border-radius: 12px;
		background: rgba(216, 255, 62, 0.08);
		color: var(--accent);
	}

	.service-name {
		font-size: 1.4rem;
		font-weight: 650;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}

	.service-short {
		color: var(--text-muted);
		font-size: 0.97rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.service-points {
		display: grid;
		gap: 0.45rem;
		margin-block-start: 0.15rem;
	}

	.service-points li {
		display: flex;
		align-items: flex-start;
		gap: 0.55rem;
		color: var(--text-muted);
		font-size: 0.9rem;
		line-height: 1.45;
	}

	.service-points :global(svg) {
		flex-shrink: 0;
		margin-block-start: 0.18rem;
		color: var(--accent);
	}

	.service-link {
		align-self: flex-start;
		margin-block-start: auto;
		padding-block-start: 0.85rem;
	}

	/* Demo work */
	.work-grid {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	@media (max-width: 1040px) {
		.work-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 700px) {
		.work-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.work-card {
		gap: 0.3rem;
		padding: 0.8rem;
	}

	.work-body {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 0.85rem 0.6rem 0.55rem;
	}

	.work-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.work-number {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: var(--text-faint);
	}

	.work-title {
		font-size: 1.32rem;
		font-weight: 650;
		letter-spacing: -0.025em;
		line-height: 1.18;
	}

	.work-summary {
		color: var(--text-muted);
		font-size: 0.94rem;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.work-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block-start: 0.1rem;
	}

	.work-body .text-link {
		align-self: flex-start;
		margin-block-start: auto;
		padding-block-start: 0.6rem;
	}

	/* Process preview */
	.step-grid {
		display: grid;
		gap: 1.25rem;
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}

	@media (max-width: 900px) {
		.step-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			row-gap: 2rem;
		}
	}

	@media (max-width: 540px) {
		.step-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.step-card {
		position: relative;
		display: grid;
		gap: 0.5rem;
		padding-block-start: 1.25rem;
		border-block-start: 1px solid var(--border-strong);
	}

	.step-card::before {
		content: '';
		position: absolute;
		inset-block-start: -1px;
		inset-inline-start: 0;
		inline-size: 2.6rem;
		block-size: 2px;
		background: var(--accent);
	}

	.step-top {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.step-num {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--accent);
	}

	.step-name {
		font-size: clamp(1.35rem, 2.2vw, 1.65rem);
		font-weight: 650;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.step-short {
		max-inline-size: 28ch;
		color: var(--text-muted);
		font-size: 0.94rem;
		line-height: 1.55;
		text-wrap: pretty;
	}
</style>
