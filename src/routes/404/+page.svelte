<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import logo from '#lib/assets/logo.svg';
</script>

<Seo
	title="Page not found"
	path="/404"
	description="This page could not be found. Head back to Until Done."
/>

<section class="not-found">
	<div class="container not-found-grid">
		<div class="not-found-copy">
			<p class="eyebrow hero-enter" style="--enter-delay: 0">404 · Nothing here</p>
			<h1 class="not-found-title hero-enter" style="--enter-delay: 1">
				This page is <em class="serif">done.</em><br />
				Just not the <span class="accent">good</span> kind.
			</h1>
			<p class="not-found-lede hero-enter" style="--enter-delay: 2">
				The link may be old, or the page moved. Let's get you back to something that works.
			</p>
			<div class="not-found-actions hero-enter" style="--enter-delay: 3">
				<a class="btn btn-primary" href="/">
					Back home
					<Icon name="arrow" class="icon-arrow" />
				</a>
				<a class="btn btn-ghost" href="/services">Explore services</a>
			</div>
		</div>

		<div class="not-found-art hero-enter" style="--enter-delay: 2" aria-hidden="true">
			<div class="art-frame"></div>
			<img class="logo-tile art-logo" src={logo} alt="" width="320" height="320" />
			<span class="art-badge">404 · not shipped</span>
		</div>
	</div>
</section>

<style>
	.not-found {
		position: relative;
		overflow: clip;
		display: grid;
		align-items: center;
		min-block-size: clamp(32rem, 68vh, 44rem);
		padding-block: clamp(3.5rem, 8vw, 6.5rem);
	}

	.not-found::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(245, 242, 234, 0.045) 1px, transparent 1px),
			linear-gradient(90deg, rgba(245, 242, 234, 0.045) 1px, transparent 1px);
		background-size: 64px 64px;
		-webkit-mask-image: radial-gradient(ellipse 85% 75% at 40% 40%, rgba(0, 0, 0, 0.7), transparent 82%);
		mask-image: radial-gradient(ellipse 85% 75% at 40% 40%, rgba(0, 0, 0, 0.7), transparent 82%);
		pointer-events: none;
	}

	.not-found-grid {
		position: relative;
		z-index: 1;
		display: grid;
		gap: clamp(2.5rem, 6vw, 4.5rem);
		align-items: center;
	}

	@media (min-width: 900px) {
		.not-found-grid {
			grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
		}
	}

	.not-found-copy {
		display: grid;
		justify-items: start;
		gap: 1.1rem;
	}

	.not-found-title {
		font-size: clamp(2.7rem, 6.6vw, 5.25rem);
		font-weight: 700;
		line-height: 0.95;
		letter-spacing: -0.045em;
		text-wrap: balance;
	}

	.not-found-lede {
		max-inline-size: 46ch;
		color: var(--text-muted);
		font-size: clamp(1.04rem, 1.5vw, 1.18rem);
		line-height: 1.6;
	}

	.not-found-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-block-start: 0.6rem;
	}

	.not-found-art {
		position: relative;
		inline-size: 100%;
		max-inline-size: 320px;
		aspect-ratio: 1 / 1;
		justify-self: center;
	}

	.art-frame {
		position: absolute;
		inset: 6%;
		border: 1px solid rgba(216, 255, 62, 0.4);
		border-radius: 26px;
		rotate: 5deg;
	}

	.art-logo {
		position: absolute;
		inset: 14%;
		inline-size: 72%;
		block-size: auto;
		border-radius: 22px;
		border: 1px solid var(--border-strong);
		rotate: -3deg;
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
	}

	.art-badge {
		position: absolute;
		inset-block-end: 2%;
		inset-inline-start: 0;
		padding: 0.55rem 0.8rem;
		border: 1px solid var(--border-strong);
		border-radius: 999px;
		background: rgba(13, 13, 15, 0.95);
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text);
		white-space: nowrap;
	}
</style>
