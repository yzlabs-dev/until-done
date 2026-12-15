<script lang="ts">
	interface Props {
		name: 'arrow' | 'check' | 'web' | 'flow' | 'layers' | 'spark' | 'mail' | 'play' | 'pause';
		size?: number;
		class?: string;
	}

	let { name, size = 20, class: className = '' }: Props = $props();
</script>

<svg
	class={className}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	{#if name === 'arrow'}
		<path d="M4.5 12h15M13.5 6l6 6-6 6" />
	{:else if name === 'check'}
		<path d="m5 12.5 4.4 4.5L19 7" />
	{:else if name === 'web'}
		<rect x="3" y="4" width="18" height="14" rx="2.5" />
		<path d="M3 8h18M7 6h.01M10 6h.01" />
		<path d="M8 21h8" />
	{:else if name === 'flow'}
		<circle cx="5" cy="6" r="2.2" />
		<circle cx="19" cy="6" r="2.2" />
		<circle cx="12" cy="18" r="2.2" />
		<path d="M7.2 6h9.6M6.3 7.9l4.4 8M17.7 7.9l-4.4 8" />
	{:else if name === 'layers'}
		<path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
		<path d="m4 12 8 4.3 8-4.3M4 16.5 12 21l8-4.5" />
	{:else if name === 'spark'}
		<path d="M12 2.5 14.4 9l6.6 2.5-6.6 2.5L12 20.5 9.6 14 3 11.5 9.6 9 12 2.5Z" />
	{:else if name === 'mail'}
		<rect x="3" y="5" width="18" height="14" rx="2.5" />
		<path d="m4 7 8 6 8-6" />
	{:else if name === 'play'}
		<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" />
	{:else if name === 'pause'}
		<path d="M8 5.5v13M16 5.5v13" stroke-width="2.4" />
	{/if}
</svg>
