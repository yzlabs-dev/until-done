<script lang="ts">
	import '@fontsource-variable/inter-tight/wght.css';
	import '@fontsource-variable/jetbrains-mono/wght.css';
	import '@fontsource/instrument-serif/latin-400-italic.css';
	import '../app.css';

	import { onNavigate } from '$app/navigation';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import CursorGlow from '#lib/components/CursorGlow.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		return new Promise<void>((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<a class="skip-link" href="#main-content">Skip to content</a>

<Header />

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

<Footer />

<CursorGlow />
