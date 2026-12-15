<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		index?: string;
		eyebrow: string;
		title: Snippet;
		lede?: string;
	}

	let { index, eyebrow, title, lede }: Props = $props();
</script>

<header class="section-head reveal">
	<p class="eyebrow">
		{#if index}<span class="eyebrow-index">{index}</span>{/if}{eyebrow}
	</p>
	<h2 class="section-title">{@render title()}</h2>
	{#if lede}
		<p class="section-lede">{lede}</p>
	{/if}
</header>
