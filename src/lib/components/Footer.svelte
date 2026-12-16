<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { nav, site } from '#lib/content.js';
</script>

<footer class="site-footer">
	<div class="container footer-inner">
		<div class="footer-brand">
			<a class="brand" href="/" aria-label="Until Done — home">
				<span class="brand-word footer-word" aria-hidden="true">
					<em class="serif">until</em><span class="brand-dot">.</span><strong>done</strong>
				</span>
			</a>
			<p class="footer-tagline">
				From <em class="serif">“What If?”</em> to <em class="serif">“We Won!!”</em><br />
				We stay until done.
			</p>
		</div>

		<nav class="footer-nav" aria-label="Footer">
			<p class="footer-heading">Explore</p>
			<ul>
				{#each nav as item (item.href)}
					<li><a href={item.href}>{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="footer-contact">
			<p class="footer-heading">Start a conversation</p>
			<a class="footer-mail" href={`mailto:${site.email}`}>{site.email}</a>
			<a class="footer-phone" href={site.phoneHref}>{site.phone}</a>
			<p class="footer-location">{site.location}</p>
			<a class="btn btn-ghost footer-btn" href="/contact">
				Start a project
				<Icon name="arrow" class="icon-arrow" size={17} />
			</a>
		</div>
	</div>

	<div class="container footer-bottom">
		<p>© Until Done</p>
		<p class="footer-site">untildone.yzlabs.dev</p>
	</div>
</footer>

<style>
	.site-footer {
		view-transition-name: site-footer;
		border-block-start: 1px solid var(--border);
		background: var(--bg-soft);
		padding-block: clamp(3rem, 6vw, 4.5rem) 1.6rem;
	}

	.footer-inner {
		display: grid;
		gap: 2.5rem;
		grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.8fr) minmax(0, 1fr);
	}

	.footer-brand {
		display: grid;
		gap: 1.1rem;
		align-content: start;
		justify-items: start;
	}

	.brand {
		display: inline-flex;
		border-radius: 8px;
		text-decoration: none;
	}

	.footer-word {
		font-size: 1.75rem;
	}

	.footer-tagline {
		max-inline-size: 26ch;
		color: var(--text-muted);
		font-size: 1.02rem;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.footer-tagline .serif {
		color: var(--text);
	}

	.footer-heading {
		margin-block-end: 0.9rem;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.footer-nav ul {
		display: grid;
		gap: 0.35rem;
		justify-items: start;
	}

	.footer-nav a {
		display: inline-flex;
		align-items: center;
		min-block-size: 32px;
		color: var(--text-muted);
		font-size: 0.95rem;
		text-decoration: none;
		transition: color 160ms ease;
	}

	.footer-nav a:hover {
		color: var(--accent);
	}

	.footer-contact {
		display: grid;
		gap: 0.9rem;
		align-content: start;
		justify-items: start;
	}

	.footer-contact .footer-heading {
		margin-block-end: 0;
	}

	.footer-mail {
		color: var(--text);
		font-size: 0.98rem;
		font-weight: 550;
		text-decoration: underline;
		text-decoration-color: rgba(216, 255, 62, 0.45);
		text-underline-offset: 4px;
		overflow-wrap: anywhere;
		transition: color 160ms ease;
	}

	.footer-mail:hover {
		color: var(--accent);
	}

	.footer-phone {
		color: var(--text-muted);
		font-size: 0.95rem;
		font-weight: 500;
		text-decoration: none;
		transition: color 160ms ease;
	}

	.footer-phone:hover {
		color: var(--accent);
	}

	.footer-location {
		color: var(--text-faint);
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.footer-btn {
		min-block-size: 44px;
		padding: 0.55rem 1.05rem;
		font-size: 0.88rem;
	}

	.footer-bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		margin-block-start: clamp(2.5rem, 5vw, 4rem);
		padding-block-start: 1.3rem;
		border-block-start: 1px solid var(--border);
		color: var(--text-faint);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	@media (max-width: 860px) {
		.footer-inner {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}

		.footer-brand {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 560px) {
		.footer-inner {
			grid-template-columns: minmax(0, 1fr);
			gap: 2rem;
		}
	}
</style>
