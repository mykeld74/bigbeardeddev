<script lang="ts">
	import '#lib/styles/reset.css';
	import '#lib/styles/app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Nav from '#lib/components/Nav.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Ambient from '#lib/components/Ambient.svelte';
	import { site } from '#lib/data/site';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// The entity, not the person: this site speaks for the LLC, with the
	// website arm listed as the other name it trades under.
	const orgSchema = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: site.name,
		alternateName: [site.shortName, site.dba.name],
		url: site.url,
		email: `mailto:${site.email}`,
		founder: {
			'@type': 'Person',
			name: site.owner,
			jobTitle: site.role
		},
		sameAs: [site.links.github, site.dba.url],
		address: { '@type': 'PostalAddress', addressLocality: 'Denver', addressRegion: 'CO' },
		knowsAbout: [
			'Svelte',
			'SvelteKit',
			'JavaScript',
			'TypeScript',
			'Web application development',
			'Mobile app development',
			'Web accessibility'
		]
	};

	// Split so the literal closing tag never appears in this file, which would
	// otherwise terminate the script block early.
	const orgSchemaTag =
		'<script type="application/ld+json">' + JSON.stringify(orgSchema) + '</' + 'script>';
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html orgSchemaTag}
</svelte:head>

<a class="skipLink" href="#main">Skip to content</a>

<Ambient />

<div class="shell">
	<Nav />
	<main id="main">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.shell {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		min-height: 100svh;
	}
</style>
