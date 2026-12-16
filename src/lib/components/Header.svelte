<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { cursorChase } from '#lib/actions/cursorChase.js';
	import Icon from '#lib/components/Icon.svelte';
	import ScrambleText from '#lib/components/ScrambleText.svelte';
	import { nav } from '#lib/content.js';

	let menuEl: HTMLDivElement | undefined = $state();
	let isWide = $state(false);

	const pathname = $derived(page.url.pathname);

	function isActive(href: string): boolean {
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}

	function syncLayout() {
		isWide = window.matchMedia('(min-width: 920px)').matches;
		if (!menuEl) return;
		if (isWide) {
			menuEl.removeAttribute('popover');
		} else if (!menuEl.hasAttribute('popover')) {
			menuEl.setAttribute('popover', 'auto');
		}
	}

	function closeMenu() {
		if (menuEl?.matches(':popover-open')) menuEl.hidePopover();
	}

	onMount(() => {
		syncLayout();
		const query = window.matchMedia('(min-width: 920px)');
		query.addEventListener('change', syncLayout);
		return () => query.removeEventListener('change', syncLayout);
	});
</script>

<header class={['site-header', { 'is-wide': isWide }]}>
	<div class="header-inner container">
		<a class="brand" href="/" aria-label="Until Done — home">
			<span class="brand-word" aria-hidden="true">
				<em class="serif">until</em><span class="brand-dot">.</span><strong>done</strong>
			</span>
		</a>

		<nav class="site-nav" aria-label="Primary">
			<button
				class="menu-button"
				type="button"
				popovertarget="site-menu"
				popovertargetaction="toggle"
				aria-controls="site-menu"
			>
				<span class="menu-bars" aria-hidden="true"><i></i><i></i></span>
				<span>Menu</span>
			</button>

			<div id="site-menu" class="site-menu" popover="auto" bind:this={menuEl}>
				<ul class="nav-list">
					{#each nav as item (item.href)}
						<li>
							<a
								href={item.href}
								aria-current={isActive(item.href) ? 'page' : undefined}
								onclick={closeMenu}
							>
								<ScrambleText text={item.label} />
							</a>
						</li>
					{/each}
				</ul>
				<div class="menu-cta">
					<a class="btn btn-primary" href="/contact" onclick={closeMenu} use:cursorChase>
						Start a project
						<Icon name="arrow" class="icon-arrow" size={17} />
					</a>
				</div>
			</div>
		</nav>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		inset-block-start: 0;
		z-index: 100;
		view-transition-name: site-header;
		border-block-end: 1px solid var(--border);
		background: rgba(9, 9, 10, 0.84);
		backdrop-filter: blur(14px);
	}

	@supports not (backdrop-filter: blur(1px)) {
		.site-header {
			background: rgba(9, 9, 10, 0.97);
		}
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-block-size: var(--header-h);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		padding-block: 0.4rem;
		border-radius: 8px;
		text-decoration: none;
	}

	.site-nav {
		display: flex;
		align-items: center;
	}

	.menu-button {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-block-size: 44px;
		padding: 0.5rem 0.9rem;
		border: 1px solid var(--border-strong);
		border-radius: 999px;
		background: transparent;
		color: var(--text);
		font-size: 0.88rem;
		font-weight: 550;
		transition:
			border-color 160ms ease,
			color 160ms ease;
	}

	.menu-button:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	.menu-bars {
		display: grid;
		gap: 4px;
	}

	.menu-bars i {
		display: block;
		inline-size: 15px;
		block-size: 1.5px;
		border-radius: 2px;
		background: currentColor;
	}

	.site-menu {
		margin: 0;
		padding: 0;
	}

	/* Narrow layout: native popover anchored under the header. */
	.site-menu[popover] {
		position: fixed;
		inset: auto;
		inset-block-start: calc(var(--header-h) + 0.5rem);
		inset-inline-end: var(--gutter);
		margin: 0;
		inline-size: min(19rem, calc(100dvw - 2 * var(--gutter)));
		max-block-size: calc(100dvh - var(--header-h) - 1.5rem);
		overflow: auto;
		padding: 0.6rem;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-md);
		background: var(--surface);
		color: var(--text);
		box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
		opacity: 0;
		translate: 0 -8px;
		transition:
			opacity 160ms ease,
			translate 180ms var(--ease-out),
			display 180ms allow-discrete,
			overlay 180ms allow-discrete;
		transition-behavior: allow-discrete;
	}

	.site-menu[popover]:popover-open {
		opacity: 1;
		translate: 0 0;
	}

	@starting-style {
		.site-menu[popover]:popover-open {
			opacity: 0;
			translate: 0 -8px;
		}
	}

	.site-menu[popover] a:not(.btn) {
		display: flex;
		align-items: center;
		min-block-size: 46px;
		padding: 0.55rem 0.85rem;
		border-radius: 10px;
		color: var(--text);
		font-family: 'JetBrains Mono Variable', var(--font-mono);
		font-size: 0.94rem;
		font-weight: 500;
		text-decoration: none;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	.site-menu[popover] a:not(.btn):hover {
		background: rgba(245, 242, 234, 0.06);
	}

	.site-menu[popover] a[aria-current='page'] {
		color: var(--accent);
		box-shadow: inset 3px 0 0 var(--accent);
	}

	.site-menu[popover] .menu-cta {
		margin-block-start: 0.4rem;
		padding-block-start: 0.6rem;
		border-block-start: 1px solid var(--border);
	}

	.site-menu[popover] .menu-cta .btn {
		inline-size: 100%;
	}

	/* Wide layout: the same list becomes the inline navigation. */
	.site-header.is-wide .menu-button {
		display: none;
	}

	.site-header.is-wide .site-menu {
		display: flex;
		align-items: center;
		gap: 0.85rem;
	}

	.site-header.is-wide .nav-list {
		display: flex;
		align-items: center;
		gap: 0.125rem;
		padding: 0.2rem;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: rgba(17, 17, 19, 0.72);
		box-shadow: inset 0 1px 0 rgba(245, 242, 234, 0.04);
	}

	.site-header.is-wide .nav-list li {
		display: flex;
	}

	.site-header.is-wide .nav-list a {
		position: relative;
		display: inline-flex;
		align-items: center;
		min-block-size: 38px;
		padding: 0.42rem 0.78rem;
		border: 1px solid transparent;
		border-radius: 999px;
		color: var(--text-muted);
		font-family: 'JetBrains Mono Variable', var(--font-mono);
		font-size: 0.86rem;
		font-weight: 500;
		line-height: 1.2;
		text-decoration: none;
		white-space: nowrap;
	}

	@media (prefers-reduced-motion: no-preference) {
		.site-header.is-wide .nav-list a {
			transition:
				color 160ms ease,
				background-color 160ms ease,
				border-color 160ms ease;
		}
	}

	.site-header.is-wide .nav-list a:hover {
		background: rgba(245, 242, 234, 0.06);
		color: var(--text);
	}

	.site-header.is-wide .nav-list a[aria-current='page'] {
		border-color: rgba(216, 255, 62, 0.34);
		background: var(--accent-soft);
		color: var(--text);
	}

	.site-header.is-wide .menu-cta .btn {
		min-block-size: 42px;
		padding: 0.55rem 1.05rem;
		font-size: 0.88rem;
		translate: 0 0;
		rotate: 0deg;
		scale: 1;
	}

	.site-header.is-wide .menu-cta .btn:global(.is-chasing) {
		position: relative;
		z-index: 2;
		pointer-events: none;
		will-change: translate;
	}

	@media (prefers-reduced-motion: no-preference) {
		.site-header.is-wide .menu-cta .btn {
			transition:
				transform 180ms var(--ease-out),
				background-color 180ms ease,
				border-color 180ms ease,
				color 180ms ease,
				scale 260ms var(--ease-spring);
		}

		.site-header.is-wide .menu-cta .btn:not(.is-chasing):hover {
			scale: 1.035;
		}

		.site-header.is-wide .menu-cta .btn:not(.is-chasing):active {
			scale: 0.97;
		}

		.site-header.is-wide .menu-cta .btn:global(.is-wiggling) {
			animation: cta-wiggle 500ms var(--ease-out) both;
		}

		@keyframes cta-wiggle {
			0%,
			100% {
				rotate: 0deg;
			}
			15% {
				rotate: -4deg;
			}
			32% {
				rotate: 3.6deg;
			}
			50% {
				rotate: -2.8deg;
			}
			68% {
				rotate: 1.8deg;
			}
			84% {
				rotate: -0.8deg;
			}
		}
	}
</style>
