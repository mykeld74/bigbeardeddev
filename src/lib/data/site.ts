export const site = {
	/** The company, as it is named wherever it appears. */
	name: 'Big Bearded Dev, LLC',
	/** The wordmark without the suffix, for structured-data alternates. */
	shortName: 'Big Bearded Dev',
	owner: 'Mike Daugherty',
	role: 'Software Developer',
	url: 'https://bigbearded.dev',
	email: 'mike@bigbearded.dev',
	tagline: 'Software built in Svelte. Live on the web, headed for the App Store and Google Play.',
	/** Home page <title>, ahead of the brand suffix. */
	homeTitle: 'Svelte & SvelteKit Developer in Denver',
	description:
		'Mike Daugherty is a Denver software developer building web apps with Svelte and SvelteKit, now bringing them to iOS and Android. Big Bearded Dev, LLC.',
	location: 'Denver, Colorado',
	since: 2012,
	/**
	 * Longest unbroken client relationship (Westwoods Community Church),
	 * shown in the hero. Stated as a floor rather than an exact figure.
	 */
	longestClient: '10+ years',
	/** The website arm: a DBA of this same LLC, with its own site and brand. */
	dba: {
		name: 'MSD Web Pros',
		url: 'https://msdweb.pro'
	},
	links: {
		github: 'https://github.com/mykeld74'
	}
} as const;

/** Years shipping software, derived so it never goes stale. */
export const yearsExperience = new Date().getFullYear() - site.since;
