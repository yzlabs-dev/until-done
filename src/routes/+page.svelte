<script module lang="ts">
	let introPlayed = false;
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import Marquee from '#lib/components/Marquee.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import DemoVisual from '#lib/components/DemoVisual.svelte';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import { demos, homeHero, processSteps, services } from '#lib/content.js';

	const TIMING = {
		write: 1250,
		hold: 120,
		morph: 640,
		fly: 400,
		bounce: 680
	} as const;

	type Phase = 'curtain' | 'writing' | 'morphing' | 'impact' | 'done';

	let phase = $state<Phase>(introPlayed ? 'done' : 'curtain');
	let curtainEl: HTMLDivElement | undefined = $state();
	let dotEl: HTMLSpanElement | undefined = $state();
	let cancelled = false;
	let curtainAnim: Animation | undefined;

	function wait(ms: number) {
		return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
	}

	function nextFrame() {
		return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
	}

	async function runIntro() {
		const root = document.documentElement;
		await Promise.race([
			document.fonts?.ready.catch(() => undefined) ?? Promise.resolve(),
			wait(900)
		]);
		if (cancelled) return;

		phase = 'writing';
		await wait(TIMING.write + TIMING.hold);
		if (cancelled) return;

		phase = 'morphing';
		await nextFrame();
		if (cancelled) return;

		const curtain = curtainEl;
		const dot = dotEl;
		if (curtain && dot) {
			const box = curtain.getBoundingClientRect();
			const rect = dot.getBoundingClientRect();
			const top = Math.max(0, rect.top - box.top);
			const left = Math.max(0, rect.left - box.left);
			const right = Math.max(0, box.right - rect.right);
			const bottom = Math.max(0, box.bottom - rect.bottom);
			curtainAnim = curtain.animate(
				[
					{ clipPath: 'inset(0px 0px 0px 0px round 0px)' },
					{
						clipPath: `inset(${top.toFixed(2)}px ${right.toFixed(2)}px ${bottom.toFixed(2)}px ${left.toFixed(2)}px round 50%)`
					}
				],
				{
					duration: TIMING.morph,
					easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
					fill: 'forwards'
				}
			);
			try {
				await curtainAnim.finished;
			} catch {
				return;
			}
			curtainAnim = undefined;
		} else {
			await wait(TIMING.morph);
		}
		if (cancelled) return;

		phase = 'impact';
		await wait(TIMING.fly);
		if (cancelled) return;

		root.dataset.homeIntro = 'enter';
		await wait(TIMING.bounce);
		if (cancelled) return;

		unlockScroll();
		phase = 'done';
	}

	function unlockScroll() {
		const root = document.documentElement;
		delete root.dataset.homeIntro;
		root.style.removeProperty('--home-intro-scrollbar');
	}

	onMount(() => {
		const root = document.documentElement;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		if (reduced.matches || introPlayed) {
			phase = 'done';
			delete root.dataset.homeIntro;
			root.style.removeProperty('--home-intro-scrollbar');
			return;
		}

		introPlayed = true;
		window.scrollTo(0, 0);
		const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);
		root.style.setProperty('--home-intro-scrollbar', `${scrollbarWidth}px`);
		root.dataset.homeIntro = 'waiting';

		const abort = () => {
			if (cancelled) return;
			cancelled = true;
			curtainAnim?.cancel();
			curtainAnim = undefined;
			unlockScroll();
		};

		const onReducedChange = () => {
			if (!reduced.matches) return;
			abort();
			phase = 'done';
		};

		reduced.addEventListener('change', onReducedChange);
		void runIntro();

		return () => {
			abort();
			reduced.removeEventListener('change', onReducedChange);
		};
	});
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

{#if phase === 'curtain' || phase === 'writing' || phase === 'morphing'}
	<div class="intro-curtain" bind:this={curtainEl} aria-hidden="true"></div>
{/if}

<section
	class="logo-hero"
	data-phase={phase}
	style={`--write-ms: ${TIMING.write}ms; --morph-ms: ${TIMING.morph}ms; --fly-ms: ${TIMING.fly}ms; --bounce-ms: ${TIMING.bounce}ms;`}
	aria-labelledby="hero-title"
>
	<div class="container logo-hero-inner">
		<h1 id="hero-title" class="logo-word" aria-label="Until Done">
			<span class="logo-until" aria-hidden="true">until</span>
			<span class="logo-dot" bind:this={dotEl} aria-hidden="true"></span>
			<span class="logo-done" aria-hidden="true">done</span>
		</h1>
		<p class="hero-desc">{homeHero.description}</p>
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
	.logo-hero {
		position: relative;
		display: grid;
		align-items: center;
		min-block-size: calc(100svh - var(--header-h));
		padding-block: clamp(3rem, 7vw, 5.5rem);
		overflow: clip;
	}

	.logo-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(245, 242, 234, 0.045) 1px, transparent 1px),
			linear-gradient(90deg, rgba(245, 242, 234, 0.045) 1px, transparent 1px);
		background-size: 64px 64px;
		-webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 48%, rgba(0, 0, 0, 0.7), transparent 82%);
		mask-image: radial-gradient(ellipse 75% 65% at 50% 48%, rgba(0, 0, 0, 0.7), transparent 82%);
		pointer-events: none;
	}

	.logo-hero::after {
		content: '';
		position: absolute;
		inset-block-start: 48%;
		inset-inline-start: 50%;
		inline-size: min(42rem, 92vw);
		block-size: min(42rem, 92vw);
		translate: -50% -50%;
		background: radial-gradient(circle, rgba(216, 255, 62, 0.11), transparent 65%);
		pointer-events: none;
	}

	.intro-curtain {
		position: fixed;
		inset: 0;
		z-index: 140;
		background: var(--accent);
		pointer-events: auto;
		clip-path: inset(0px 0px 0px 0px round 0px);
	}

	.logo-hero-inner {
		position: relative;
		z-index: 150;
		display: grid;
		justify-items: center;
		gap: clamp(1.4rem, 3vw, 2.2rem);
		text-align: center;
	}

	.logo-word {
		display: inline-flex;
		align-items: baseline;
		justify-content: center;
		margin: 0;
		color: var(--text);
		font-family: var(--font-sans);
		font-size: clamp(3.6rem, 14vw, 8.5rem);
		font-weight: 750;
		line-height: 0.9;
		letter-spacing: -0.055em;
		white-space: nowrap;
		transform-origin: center 68%;
	}

	.logo-until {
		display: inline-block;
		padding-inline: 0.1em;
		margin-inline: -0.1em;
		font-family: var(--font-serif);
		font-style: italic;
		font-weight: 400;
		font-size: 1.12em;
		line-height: 0.8;
		letter-spacing: -0.025em;
		color: transparent;
		background-image: linear-gradient(
			90deg,
			var(--text) 0%,
			var(--text) 42%,
			var(--accent-ink) 58%,
			var(--accent-ink) 100%
		);
		background-size: 300% 100%;
		background-repeat: no-repeat;
		background-position: 0% 0;
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.logo-dot {
		display: inline-block;
		flex: 0 0 auto;
		inline-size: 0.15em;
		block-size: 0.15em;
		margin-inline: 0.08em 0.05em;
		border-radius: 50%;
		background: var(--accent);
		translate: 0 -0.02em;
	}

	.logo-done {
		display: inline-block;
		font-family: var(--font-sans);
		font-weight: 750;
		line-height: 0.9;
		letter-spacing: -0.06em;
		translate: 0 0;
	}

	.hero-desc {
		margin: 0;
		max-inline-size: 58ch;
		color: var(--text-muted);
		font-size: clamp(1rem, 1.5vw, 1.16rem);
		line-height: 1.65;
		text-wrap: pretty;
	}

	.logo-hero[data-phase='curtain'] .logo-until,
	.logo-hero[data-phase='writing'] .logo-until {
		background-position: 100% 0;
		-webkit-mask-image: linear-gradient(96deg, #000 0%, #000 38%, transparent 45%);
		mask-image: linear-gradient(96deg, #000 0%, #000 38%, transparent 45%);
		-webkit-mask-size: 320% 110%;
		mask-size: 320% 110%;
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
	}

	.logo-hero[data-phase='curtain'] .logo-until {
		-webkit-mask-position: 100% 0;
		mask-position: 100% 0;
	}

	.logo-hero[data-phase='writing'] .logo-until {
		animation: until-write var(--write-ms) cubic-bezier(0.42, 0.02, 0.24, 1) both;
	}

	.logo-hero[data-phase='morphing'] .logo-until {
		animation: until-invert var(--morph-ms) cubic-bezier(0.65, 0, 0.35, 1) both;
	}

	@keyframes until-write {
		from {
			-webkit-mask-position: 100% 0;
			mask-position: 100% 0;
		}
		to {
			-webkit-mask-position: 0% 0;
			mask-position: 0% 0;
		}
	}

	@keyframes until-invert {
		from {
			background-position: 100% 0;
		}
		to {
			background-position: 0% 0;
		}
	}

	.logo-hero[data-phase='curtain'] .logo-dot,
	.logo-hero[data-phase='writing'] .logo-dot,
	.logo-hero[data-phase='morphing'] .logo-dot,
	.logo-hero[data-phase='curtain'] .logo-done,
	.logo-hero[data-phase='writing'] .logo-done,
	.logo-hero[data-phase='morphing'] .logo-done,
	.logo-hero[data-phase='curtain'] .hero-desc,
	.logo-hero[data-phase='writing'] .hero-desc,
	.logo-hero[data-phase='morphing'] .hero-desc {
		opacity: 0;
	}

	.logo-hero[data-phase='impact'] .logo-dot {
		animation: dot-pop 300ms var(--ease-spring) both;
	}

	.logo-hero[data-phase='impact'] .logo-done {
		animation: done-fly var(--fly-ms) cubic-bezier(0.58, 0.01, 0.86, 0.38) both;
	}

	.logo-hero[data-phase='impact'] .logo-word {
		animation: logo-impact var(--bounce-ms) var(--ease-out) var(--fly-ms) both;
	}

	.logo-hero[data-phase='impact'] .hero-desc {
		animation: desc-in 620ms var(--ease-out) var(--fly-ms) both;
	}

	@keyframes dot-pop {
		0% {
			opacity: 1;
			scale: 1;
		}
		35% {
			scale: 1.4;
		}
		65% {
			scale: 0.88;
		}
		100% {
			opacity: 1;
			scale: 1;
		}
	}

	@keyframes done-fly {
		0% {
			opacity: 0;
			translate: 60vw 0;
		}
		10% {
			opacity: 1;
		}
		100% {
			opacity: 1;
			translate: 0 0;
		}
	}

	@keyframes logo-impact {
		0% {
			scale: 1 1;
			translate: 0 0;
		}
		16% {
			scale: 0.965 1.035;
			translate: -5px 0;
		}
		34% {
			scale: 1.03 0.978;
			translate: 4px 0;
		}
		52% {
			scale: 0.988 1.01;
			translate: -2.5px 0;
		}
		70% {
			scale: 1.01 0.995;
			translate: 1.5px 0;
		}
		86% {
			scale: 0.997 1.002;
			translate: -0.5px 0;
		}
		100% {
			scale: 1 1;
			translate: 0 0;
		}
	}

	@keyframes desc-in {
		from {
			opacity: 0;
			translate: 0 14px;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.intro-curtain {
			display: none !important;
		}

		.logo-until {
			color: var(--text) !important;
			-webkit-text-fill-color: currentColor !important;
			background-image: none !important;
			-webkit-mask-image: none !important;
			mask-image: none !important;
			animation: none !important;
		}

		.logo-dot {
			opacity: 1 !important;
			scale: 1 !important;
			animation: none !important;
		}

		.logo-done,
		.hero-desc {
			opacity: 1 !important;
			translate: 0 0 !important;
			animation: none !important;
		}

		.logo-word {
			scale: 1 !important;
			translate: 0 0 !important;
			animation: none !important;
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
