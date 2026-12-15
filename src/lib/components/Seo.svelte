<script lang="ts">
	import { site } from '#lib/content.js';

	interface Props {
		title: string;
		description: string;
		path?: string;
	}

	let { title, description, path = '/' }: Props = $props();

	const fullTitle = $derived(title === site.name ? title : `${title} — ${site.name}`);
	const canonical = $derived(`${site.url}${path === '/' ? '/' : path}`);
	const ogImage = $derived(`${site.url}/og.png`);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Until Done — custom web apps and workflow automation" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>
