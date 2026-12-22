/**
 * A bullet under a service. A plain string is rendered as-is; the object form
 * appends a link, so only the final words are clickable rather than the whole
 * line.
 */
import { site } from './site';

export type ServicePoint = string | { text: string; link: string; href: string };

export type Service = {
	title: string;
	summary: string;
	points: ServicePoint[];
};

export const services: Service[] = [
	{
		title: 'Web applications',
		summary:
			"The kind with real accounts, real permissions and a database designed for your job instead of borrowed from somebody else's. I spend a cheerful amount of time on the unglamorous parts, because those are the ones that decide whether people trust the thing.",
		points: [
			'Sign-in, accounts and password recovery',
			'A Postgres schema built for your data',
			'Your users only ever see their own data',
			'Monitored, backed up and kept current'
		]
	},
	{
		title: 'The same app, on a phone',
		summary:
			"Write it once, run it in a browser, then send the same thing to the App Store and Google Play — far nicer than paying to have one product built three times. I'm walking my own apps through that process right now, which means I'm learning the paperwork on my dime instead of yours.",
		points: [
			'A native shell around a SvelteKit app',
			'Offline-tolerant, built for a thumb',
			'Store listings and review wrangled for you',
			'The release paperwork is my problem, not yours'
		]
	},
	{
		title: 'Websites, under MSD Web Pros',
		summary:
			"Came here for a website? Same beard, same hands, different sign on the door. Website work trades as MSD Web Pros, so nobody has to guess which half of the business they're talking to.",
		points: [
			'Custom sites in Svelte and SvelteKit',
			'Content you can edit yourself',
			'Rebuilds, rescues and takeovers',
			{ text: 'Check them out at', link: site.dba.name, href: site.dba.url }
		]
	},
	{
		title: 'Keeping it alive',
		summary:
			"Software nobody maintains quietly stops being an asset and starts being a liability. A decade of client sites are still up because somebody kept showing up for them. I'm the somebody.",
		points: [
			'Framework and dependency upgrades',
			'Performance and accessibility work',
			'Error monitoring that surfaces failures early',
			'Still answering the phone next year'
		]
	}
];

export type ProcessStep = {
	n: string;
	title: string;
	body: string;
};

export const processSteps: ProcessStep[] = [
	{
		n: '01',
		title: 'We talk',
		body: "What it has to do, who it's for, and how you'll know it worked. No pitch deck, no discovery-phase invoice — just a lot of questions and me actually listening to the answers."
	},
	{
		n: '02',
		title: 'I design it',
		body: 'You see screens built around your real content and your real data, not lorem ipsum and a stock photo of a handshake. We settle the shape of the thing before a line of production code exists.'
	},
	{
		n: '03',
		title: 'I build it',
		body: "Tested on real devices, checked for speed and accessibility as I go. You get a preview link early, so you can watch it grow up and tell me when I've got something wrong."
	},
	{
		n: '04',
		title: 'You launch, I stay',
		body: "We go live, I show you how to run it, and then I don't vanish. I'm still here next year when you want to change something."
	}
];

export type SkillGroup = {
	label: string;
	items: string[];
};

export const skillGroups: SkillGroup[] = [
	{
		label: 'Core',
		items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Accessibility', 'Responsive design']
	},
	{
		label: 'Frameworks',
		items: ['Svelte 5', 'SvelteKit', 'Runes', 'React', 'Gatsby', 'Vite']
	},
	{
		label: 'Content & data',
		items: ['Sanity', 'GROQ', 'Drizzle', 'Postgres', 'Neon', 'Better Auth']
	},
	{
		label: 'Motion & craft',
		items: ['GSAP', 'View transitions', 'CSS animation', 'Scroll-driven animation', 'SVG']
	},
	{
		label: 'Ship & run',
		items: ['Netlify', 'Cloudflare', 'Capacitor', 'Stripe', 'Sentry', 'Git']
	}
];
