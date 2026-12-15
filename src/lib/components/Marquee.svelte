<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { capabilities } from '#lib/content.js';

	let paused = $state(false);
</script>

<div class="ticker-bar">
	<div
		id="capability-ticker"
		class={['marquee-viewport', { 'is-paused': paused }]}
	>
		<div class="marquee-track">
			{#each [0, 1] as copy (copy)}
				<ul class="marquee-group" aria-hidden={copy === 1 ? 'true' : undefined}>
					{#each capabilities as item (item)}
						<li>
							<span>{item}</span>
							<Icon name="spark" size={13} class="marquee-star" />
						</li>
					{/each}
				</ul>
			{/each}
		</div>
	</div>
	<button
		class="marquee-toggle"
		type="button"
		aria-controls="capability-ticker"
		onclick={() => (paused = !paused)}
	>
		<Icon name={paused ? 'play' : 'pause'} size={13} />
		<span>{paused ? 'Play' : 'Pause'}{' '}<span class="visually-hidden">capability ticker</span></span>
	</button>
</div>

<style>
	.ticker-bar {
		display: flex;
		align-items: stretch;
		border-block: 1px solid var(--border);
		background: var(--bg-soft);
	}

	.marquee-viewport {
		flex: 1 1 auto;
		min-inline-size: 0;
		overflow: hidden;
	}

	.marquee-track {
		display: flex;
		inline-size: max-content;
	}

	.marquee-group {
		display: flex;
		align-items: center;
		gap: 1.9rem;
		margin: 0;
		padding: 0.95rem 0 0.95rem 1.9rem;
		list-style: none;
	}

	.marquee-group li {
		display: inline-flex;
		align-items: center;
		gap: 1.9rem;
		white-space: nowrap;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.marquee-group :global(.marquee-star) {
		color: var(--accent);
		flex-shrink: 0;
	}

	.marquee-toggle {
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-inline-size: 48px;
		padding-inline: 1rem;
		border: 0;
		border-inline-start: 1px solid var(--border);
		background: transparent;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		transition:
			color 160ms ease,
			background-color 160ms ease;
	}

	.marquee-toggle:hover {
		background: rgba(245, 242, 234, 0.04);
		color: var(--text);
	}

	@media (prefers-reduced-motion: no-preference) {
		.marquee-viewport:not(.is-paused) .marquee-track {
			animation: ticker-scroll 38s linear infinite;
		}

		.marquee-viewport:not(.is-paused):hover .marquee-track {
			animation-play-state: paused;
		}

		@keyframes ticker-scroll {
			to {
				translate: -50% 0;
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee-viewport {
			overflow: visible;
		}

		.marquee-track {
			display: block;
			inline-size: auto;
		}

		.marquee-group[aria-hidden='true'] {
			display: none;
		}

		.marquee-group {
			flex-wrap: wrap;
			justify-content: center;
			gap: 0.55rem 1.25rem;
			padding: 0.95rem var(--gutter);
		}

		.marquee-group li {
			gap: 0.7rem;
			white-space: normal;
		}

		.marquee-toggle {
			display: none;
		}
	}
</style>
