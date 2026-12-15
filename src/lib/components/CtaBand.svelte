<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { site } from '#lib/content.js';
</script>

<section class="cta-section section" aria-labelledby="cta-title">
	<div class="container">
		<div class="cta-band reveal">
			<div class="cta-content">
				<p class="cta-eyebrow">Have an idea?</p>
				<h2 id="cta-title" class="cta-title">
					Bring us the <em class="serif">“what if.”</em><br />We'll bring it home.
				</h2>
				<p class="cta-copy">
					Tell us what you're trying to build or fix. We'll reply by email with questions or a clear
					next step.
				</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-dark" href="/contact">
					Start a project
					<Icon name="arrow" class="icon-arrow" />
				</a>
				<a class="cta-mail" href={`mailto:${site.email}`}>{site.email}</a>
			</div>
		</div>
	</div>
</section>

<style>
	.cta-section {
		padding-block-start: 0;
	}

	.cta-band {
		position: relative;
		overflow: clip;
		display: grid;
		gap: 2rem;
		padding: clamp(2rem, 5vw, 4.25rem);
		border-radius: var(--radius-xl);
		background: var(--accent);
		color: var(--accent-ink);
	}

	.cta-band::after {
		content: '';
		position: absolute;
		inline-size: 28rem;
		block-size: 28rem;
		inset-block-end: -18rem;
		inset-inline-end: -8rem;
		border: 1px solid rgba(10, 10, 11, 0.16);
		border-radius: 50%;
		pointer-events: none;
	}

	.cta-content,
	.cta-actions {
		position: relative;
		z-index: 1;
	}

	.cta-eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		margin: 0 0 1rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: rgba(10, 10, 11, 0.72);
	}

	.cta-eyebrow::before {
		content: '';
		inline-size: 1.6rem;
		block-size: 1px;
		background: currentColor;
	}

	.cta-title {
		font-size: clamp(2.15rem, 5.6vw, 4.5rem);
		font-weight: 700;
		line-height: 0.95;
		letter-spacing: -0.045em;
		text-wrap: balance;
	}

	.cta-title .serif {
		letter-spacing: -0.02em;
	}

	.cta-copy {
		max-inline-size: 48ch;
		margin-block-start: 1.1rem;
		font-size: clamp(1rem, 1.4vw, 1.12rem);
		line-height: 1.6;
		color: rgba(10, 10, 11, 0.78);
	}

	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.4rem;
	}

	.cta-mail {
		font-weight: 600;
		font-size: 0.95rem;
		text-decoration: underline;
		text-underline-offset: 4px;
		text-decoration-color: rgba(10, 10, 11, 0.35);
		overflow-wrap: anywhere;
		transition: text-decoration-color 160ms ease;
	}

	.cta-mail:hover {
		text-decoration-color: var(--accent-ink);
	}

	@media (min-width: 820px) {
		.cta-band {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: end;
			gap: 3rem;
		}

		.cta-actions {
			flex-direction: column;
			align-items: flex-end;
			gap: 0.9rem;
		}
	}
</style>
