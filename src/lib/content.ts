export const site = {
	name: 'Until Done',
	url: 'https://untildone.yzlabs.dev',
	email: 'thinkuntildone@gmail.com',
	phone: '+91 9342639625',
	phoneHref: 'tel:+919342639625',
	location: 'Coimbatore, Tamilnadu - 641005',
	tagline: "From 'What If?' to 'We Won!!'",
	promise: 'We stay until done.',
	description:
		'Until Done is a small software team building custom web apps with payment gateways and workflow automation — WhatsApp flows, internal tools, and the glue in between.'
} as const;

export const homeHero = {
	description:
		'Until Done is a small software team that builds custom web apps with payment gateways — and automates the workflows around them, from WhatsApp order desks to the internal tools your team runs on.'
} as const;

export interface NavItem {
	label: string;
	href: string;
}

export const nav: NavItem[] = [
	{ label: 'Services', href: '/services' },
	{ label: 'Process', href: '/process' },
	{ label: 'About', href: '/about' },
	{ label: 'Blog', href: '/blogs' }
];

export const capabilities = [
	'Custom web apps',
	'Payment gateways',
	'WhatsApp automation',
	'Internal tools',
	'Workflow automation',
	'Until it ships'
];

export type ServiceIconName = 'web' | 'flow' | 'layers';

export interface Service {
	id: string;
	number: string;
	icon: ServiceIconName;
	name: string;
	short: string;
	pageLede: string;
	deliverables: string[];
	typicalBuilds: string[];
}

export const services: Service[] = [
	{
		id: 'web-apps',
		number: '01',
		icon: 'web',
		name: 'Custom web apps',
		short:
			'Storefronts, booking flows and client portals built around how your business actually works — with payment gateways wired in from day one.',
		pageLede:
			'Custom web applications that handle the real work: taking orders, collecting payments, managing customers and giving your team a clear view of what is going on.',
		deliverables: [
			'Customer-facing apps — booking, ordering, portals and checkout flows',
			'Payment gateway integration — one-off payments, deposits or subscriptions',
			'Admin dashboards to manage orders, customers and content day to day',
			'Deployment, testing and documentation so it holds up after launch'
		],
		typicalBuilds: [
			'Booking and reservation systems',
			'Order and checkout web apps',
			'Client portals and self-service accounts',
			'Subscription and recurring payment flows'
		]
	},
	{
		id: 'automation',
		number: '02',
		icon: 'flow',
		name: 'Workflow automation',
		short:
			'WhatsApp order desks, follow-ups and handoffs that run themselves — so your team stops retyping the same information into five places.',
		pageLede:
			'Automation that takes the repetitive work off your team: WhatsApp-driven customer flows, connected tools, and notifications that arrive where people already look.',
		deliverables: [
			'WhatsApp automation — order intake, status updates and follow-ups',
			'Connect forms, spreadsheets, CRMs and internal systems',
			'Approvals, alerts and handoffs without copy-paste',
			'Reliable retries and logging so you can see what ran and when'
		],
		typicalBuilds: [
			'WhatsApp order intake desks',
			'Automated customer confirmations and reminders',
			'Lead capture and routing between tools',
			'Daily summaries for owners and teams'
		]
	},
	{
		id: 'internal-tools',
		number: '03',
		icon: 'layers',
		name: 'Internal tools',
		short:
			'Dashboards and admin panels that replace the fragile spreadsheet — built around your process, not a generic template.',
		pageLede:
			'When off-the-shelf software does not fit and spreadsheets are holding the business together, we build the internal tool that matches how your team actually works.',
		deliverables: [
			'Role-based dashboards for owners, admins and field teams',
			'Track jobs, orders, inventory or approvals in one place',
			'Simple reporting without exporting everything to spreadsheets',
			'Integrations with the tools you already rely on'
		],
		typicalBuilds: [
			'Operations dashboards',
			'Job and order tracking tools',
			'Approval and request workflows',
			'Spreadsheet-replacement back offices'
		]
	}
];

export interface DemoConcept {
	id: string;
	number: string;
	visual: 'checkout' | 'whatsapp' | 'ops';
	title: string;
	summary: string;
	problem: string;
	includes: string[];
	tags: string[];
}

export const demos: DemoConcept[] = [
	{
		id: 'checkout',
		number: '01',
		visual: 'checkout',
		title: 'Order & payment web app',
		summary:
			'A custom web app that takes orders or bookings and collects payment on the spot.',
		problem:
			'Orders arrive through messages and spreadsheets. Someone has to chase payment, confirm the order manually and keep a list that everyone trusts.',
		includes: [
			'Catalogue or booking flow with clear pricing',
			'Payment gateway integration with confirmation emails',
			'Admin view for orders, statuses and refunds',
			'Automatic confirmation sent to the customer'
		],
		tags: ['Web app', 'Payments', 'Admin dashboard']
	},
	{
		id: 'whatsapp-orders',
		number: '02',
		visual: 'whatsapp',
		title: 'WhatsApp order desk',
		summary:
			'An automation that turns WhatsApp conversations into structured orders your team can actually track.',
		problem:
			'Customers order on WhatsApp and a team member retypes every message into a spreadsheet or group chat — slow, error-prone and easy to lose.',
		includes: [
			'Guided order intake with quick replies',
			'Orders pushed into a shared dashboard or sheet',
			'Automatic status updates back to the customer',
			'End-of-day summary for the team'
		],
		tags: ['WhatsApp automation', 'Integrations', 'Workflow']
	},
	{
		id: 'ops-desk',
		number: '03',
		visual: 'ops',
		title: 'Ops desk internal tool',
		summary:
			'A focused internal dashboard that replaces scattered spreadsheets and manual status updates.',
		problem:
			'Jobs, approvals and status live in several spreadsheets. Nobody is sure which version is current, and updates get lost between shifts.',
		includes: [
			'One place to track jobs, orders or requests',
			'Statuses, assignments and approval steps',
			'Notifications when something needs attention',
			'Simple reporting for the person running the day'
		],
		tags: ['Internal tool', 'Dashboard', 'Automation']
	}
];

export interface ProcessStep {
	number: string;
	name: string;
	short: string;
	detail: string;
}

export const processSteps: ProcessStep[] = [
	{
		number: '01',
		name: 'What if?',
		short: 'Understand the problem — and what “done” looks like.',
		detail:
			'We start with the problem, not the code. A direct conversation about how things work today, where the friction is, and what success looks like in your hands.'
	},
	{
		number: '02',
		name: 'Blueprint',
		short: 'Turn the idea into a clear scope and plan.',
		detail:
			'You get a clear scope: what we are building, what we are not building, how the pieces fit together, and what it will cost. No mystery scope, no surprise invoices.'
	},
	{
		number: '03',
		name: 'Build',
		short: 'Build in small, visible increments with early demos.',
		detail:
			'We build the most important pieces first and show working software early. You give feedback while changes are still cheap, and you can see the thing taking shape.'
	},
	{
		number: '04',
		name: 'Until done',
		short: 'Test real flows, launch properly, and stay until it works.',
		detail:
			'We test the real journeys, deploy it, and stay on it until it works in your hands — not just on our screens. Then we hand over cleanly, with the option to keep improving.'
	}
];

export const processPrinciples = [
	{
		title: 'Clear scope first',
		text: 'We agree on what we are building (and what we are not) before the build starts.'
	},
	{
		title: 'Working software early',
		text: 'You see real screens and real flows early, not a status report that says “almost there”.'
	},
	{
		title: 'Direct communication',
		text: 'You talk to the people building your software. No layers, no account-manager telephone game.'
	},
	{
		title: 'We stay until done',
		text: 'Finishing is the job. We do not call it complete while the important flows are still fragile.'
	}
];

export const processNeeds = [
	'Access to the people who know the current process inside out',
	'Quick feedback when we share a working piece',
	'A decision-maker who can say “ship it”'
];

export const values = [
	{
		title: 'Stay until done.',
		text: 'Finishing is the job. We do not hand over something that technically works and quietly falls apart.'
	},
	{
		title: 'Solve the real problem.',
		text: 'We start with how the business runs today, then build the smallest thing that makes it meaningfully better.'
	},
	{
		title: 'Keep it simple.',
		text: 'Boring, reliable tech where it helps. Custom code where it earns its place. Nothing added just to look clever.'
	},
	{
		title: 'Hand over cleanly.',
		text: 'You get something you can understand, use and own — not a black box that only works while we are around.'
	}
];

// Pricing tiers are PLACEHOLDERS — replace names, amounts and feature lists before launch.
export interface PricingPlan {
	id: string;
	name: string;
	price: string;
	cadence: string;
	summary: string;
	features: string[];
	cta: string;
	featured?: boolean;
	badge?: string;
}

export const pricingPlans: PricingPlan[] = [
	{
		id: 'sprint',
		name: 'Sprint',
		price: '₹1,25,000',
		cadence: 'from · one-off',
		summary: 'Get clarity — and a running start — before committing to a full build.',
		features: [
			'Discovery session and current-process review',
			'Scope, architecture and delivery plan',
			'A small automation pilot or clickable prototype',
			'Clear next-step roadmap with priorities'
		],
		cta: 'Start with a sprint'
	},
	{
		id: 'build',
		name: 'Build',
		price: '₹5,00,000',
		cadence: 'from · one-off',
		summary: 'Your custom web app or workflow automation, built and shipped.',
		features: [
			'Custom web app or workflow automation',
			'Payment gateway integration where needed',
			'Admin dashboard or internal tool',
			'Testing, deployment and clean handover'
		],
		cta: 'Scope my build',
		featured: true,
		badge: 'Full build'
	},
	{
		id: 'partner',
		name: 'Partner',
		price: '₹1,00,000',
		cadence: 'from · per month',
		summary: 'Keep improving after launch with a steady block of time each month.',
		features: [
			'Monthly block of improvements and fixes',
			'Automation maintenance and tweaks',
			'New features as your needs change',
			'Direct support by email'
		],
		cta: 'Talk about a retainer'
	}
];

export const pricingIncludes = [
	'Fixed scope and price before we build',
	'Working demos as we go',
	'Deployment and documentation at handover',
	'We stay until done'
];
