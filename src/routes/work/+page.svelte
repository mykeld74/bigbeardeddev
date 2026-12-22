<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/Seo.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { apps, sites } from '#lib/data/projects';
	import { site } from '#lib/data/site';
</script>

<Seo
	title="Web Apps & Client Websites"
	description="Trivia Battle, Workout Builder and Body Ledger: live web apps built and run by Big Bearded Dev, plus client websites now under MSD Web Pros."
/>

<section class="section pageHead">
	<div class="wrap">
		<p class="eyebrow">The apps</p>
		<h1>Built, and running</h1>
		<p class="lead prose">
			Built here, live, and in daily use — and the starting point for what goes to the App Store and
			Google Play. Click through and actually use them. A working app tells you more about me than a
			case study ever could.
		</p>
	</div>
</section>

<section class="section workSection">
	<div class="wrap">
		<!-- No scroll reveal here: three cards land in one row on a desktop, so
		     there is nothing to stagger and they are on screen at load. Add
		     `revealRow revealRow3` back, and `reveal` to the item, if the list
		     grows past a single row. -->
		<ul class="workGrid" role="list">
			{#each apps as project (project.slug)}
				<li><ProjectCard {project} priority /></li>
			{/each}
		</ul>
	</div>
</section>

<section class="section altSection">
	<div class="wrap">
		<header class="sectionHead reveal">
			<p class="eyebrow">Before the apps</p>
			<h2>{sites.length} client sites, still live</h2>
			<p class="lead prose">
				A decade of website work for small businesses, churches and nonprofits — most of it still
				maintained. That side of the company now trades as {site.dba.name}, where each of these gets
				the write-up it deserves.
			</p>
		</header>

		<ul class="siteList reveal" role="list">
			{#each sites as project (project.slug)}
				<li>
					<a href={project.url} rel="external noreferrer" target="_blank">
						<span class="siteName">{project.name}</span>
						<span class="siteSector">{project.sector}</span>
					</a>
				</li>
			{/each}
		</ul>

		<p class="sectionFoot">
			<a class="btn btnGhost" href={site.dba.url} rel="external noreferrer" target="_blank">
				See them at {site.dba.name}
			</a>
		</p>
	</div>
</section>

<section class="section">
	<div class="wrap">
		<div class="card ctaCard reveal">
			<div>
				<h2>Want something like this built?</h2>
				<p class="lead">
					Tell me what you're building and what it has to do. You'll get a straight answer on
					whether I'm the right person for it — and if what you really need is a website, I'll walk
					you next door to {site.dba.name}.
				</p>
			</div>
			<div class="ctaActions">
				<a class="btn btnPrimary" href={resolve('/contact')}>Start a project</a>
				<a class="btn btnGhost" href="mailto:{site.email}" rel="external">Email me</a>
			</div>
		</div>
	</div>
</section>

<style>
	.altSection {
		position: relative;
		background: color-mix(in oklab, var(--base800) 55%, transparent);
		border-block: 1px solid var(--border);
	}

	.sectionHead {
		margin-bottom: clamp(2rem, 1rem + 3vw, 3.5rem);
	}

	.sectionHead .lead {
		margin-top: 1rem;
	}

	.sectionFoot {
		margin-top: clamp(2rem, 1rem + 2vw, 3rem);
	}

	/* Client sites are listed rather than shown: the full write-ups live on the
	   MSD Web Pros site, and running the same cards on both domains would put
	   the same text at two addresses. */
	.siteList {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
		gap: 0.25rem 1.5rem;
		margin: 0;
		padding: 0;
	}

	.siteList a {
		/* Column, not a wrapping row: side by side, the sector sits beside short
		   names and under long ones, which reads as a mistake down a list. */
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 0.7rem 0;
		border-bottom: 1px solid var(--border);
		text-decoration: none;
		color: inherit;
	}

	.siteList a:hover .siteName,
	.siteList a:focus-visible .siteName {
		color: var(--blue300);
	}

	.siteName {
		font-weight: 600;
		transition: color 0.2s ease;
	}

	.siteSector {
		font-size: var(--stepSm);
		color: var(--textMuted);
	}

	.pageHead {
		padding-block: clamp(3rem, 1.5rem + 5vw, 5.5rem) 0;
	}

	.pageHead h1 {
		font-size: var(--step4);
		margin-bottom: 1.25rem;
	}

	.workSection {
		padding-top: clamp(2.5rem, 1.5rem + 3vw, 4rem);
	}

	.workGrid {
		display: grid;
		grid-template-columns: 1fr;
		gap: clamp(1.25rem, 0.5rem + 2vw, 2rem);
		margin: 0;
		padding: 0;
	}

	.workGrid > li {
		display: flex;
	}

	@media (min-width: 46rem) {
		.workGrid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	/* Matches the home page, so the apps row breaks at the same width. */
	@media (min-width: 60rem) {
		.workGrid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.ctaCard {
		display: grid;
		gap: 2rem;
		padding: clamp(2rem, 1.25rem + 3vw, 3.5rem);
		background:
			radial-gradient(
				120% 140% at 0% 0%,
				color-mix(in oklab, var(--blue700) 45%, transparent),
				transparent 60%
			),
			var(--surface);
	}

	.ctaCard .lead {
		margin-top: 1rem;
		max-width: 48ch;
	}

	.ctaActions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		align-content: center;
	}

	@media (min-width: 54rem) {
		.ctaCard {
			grid-template-columns: 1.4fr auto;
			align-items: center;
		}
	}
</style>
