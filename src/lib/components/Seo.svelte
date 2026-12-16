<script lang="ts">
	import { site } from '#lib/content.js';

	interface Props {
		title: string;
		description: string;
		path?: string;
		rawTitle?: boolean;
		ogTitle?: string;
		ogDescription?: string;
		image?: string;
	}

	let {
		title,
		description,
		path = '/',
		rawTitle = false,
		ogTitle,
		ogDescription,
		image = '/og.png'
	}: Props = $props();

	const fullTitle = $derived(
		rawTitle || title === site.name ? title : `${title} — ${site.name}`
	);
	const socialTitle = $derived(ogTitle ?? fullTitle);
	const socialDescription = $derived(ogDescription ?? description);
	const canonical = $derived(`${site.url}${path === '/' ? '/' : path}`);
	const ogImage = $derived(`${site.url}${image}`);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={socialTitle} />
	<meta property="og:description" content={socialDescription} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Until Done — custom web apps and workflow automation" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={socialTitle} />
	<meta name="twitter:description" content={socialDescription} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>
