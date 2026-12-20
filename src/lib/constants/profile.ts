/**
 * Profile Constants
 * Centralized data for the portfolio - edit here to update the entire site
 */

// ============================================
// PERSONAL INFORMATION
// ============================================

import AskEchoImage from '$lib/assets/projects/askEcho/Screenshot 2026-04-06 at 21.34.06.png';
import KnotImage from '$lib/assets/projects/Knot/Knot.jpeg';
import Tonta01 from '$lib/assets/projects/tonta/tonta-01.png';
import Tonta02 from '$lib/assets/projects/tonta/tonta-02.png';
import Tonta03 from '$lib/assets/projects/tonta/tonta-03.png';

export const personalInfo = {
	name: 'Santiago Vázquez Villarreal',
	shortName: 'Santiago Vázquez',
	title: 'Full-Stack Engineer',
	location: 'Monterrey, Mexico',
	locationShort: 'Monterrey, MX',
	employer: 'Level8',
	phone: '+52 81 1778 7532',
	email: 'santiago.vqz@gmail.com',
	social: {
		github: 'https://github.com/SantivqzV',
		linkedin: 'https://www.linkedin.com/in/santiagovqzv/'
	}
} as const;

// ============================================
// PROFESSIONAL PROFILE
// ============================================

export const professionalProfile = {
	tagline: 'I build the player app at Level8.',
	intro:
		'At football academies in France, players use it to check in with coaches and track their progress.',
	bio: 'Before Level8, I built software for city governments at CityFront AI. Our four apps served more than 4,000 residents across the US.',
	headline: 'I work primarily in TypeScript and Python, using SvelteKit, FastAPI, and PostgreSQL.'
} as const;

// ============================================
// TECHNICAL SKILLS
// ============================================

export interface Skill {
	name: string;
	category:
		| 'Framework'
		| 'Language'
		| 'Cloud'
		| 'Backend'
		| 'Mobile'
		| 'Testing'
		| 'AI'
		| 'DevOps'
		| 'Database';
	size: 'large' | 'medium' | 'small';
	icon: string;
	color: string;
}

export const technicalSkills: Skill[] = [
	{ name: 'TypeScript', category: 'Language', size: 'large', icon: 'TS', color: '#3178C6' },
	{ name: 'Python', category: 'Language', size: 'large', icon: 'Py', color: '#3776AB' },
	{ name: 'SQL', category: 'Language', size: 'medium', icon: 'SQL', color: '#4169E1' },
	{ name: 'C/C++', category: 'Language', size: 'small', icon: 'C', color: '#00599C' },
	{ name: 'SvelteKit', category: 'Framework', size: 'large', icon: '⚡', color: '#FF3E00' },
	{ name: 'React', category: 'Framework', size: 'medium', icon: '⚛', color: '#61DAFB' },
	{ name: 'Next.js', category: 'Framework', size: 'medium', icon: '▲', color: '#000000' },
	{ name: 'Capacitor', category: 'Mobile', size: 'large', icon: '⚡', color: '#119EFF' },
	{ name: 'React Native', category: 'Mobile', size: 'medium', icon: '📱', color: '#61DAFB' },
	{ name: 'FastAPI', category: 'Backend', size: 'large', icon: '🚀', color: '#009688' },
	{ name: 'NestJS', category: 'Backend', size: 'medium', icon: 'N', color: '#E0234E' },
	{ name: 'Node.js', category: 'Backend', size: 'medium', icon: '⬢', color: '#339933' },
	{ name: 'Django', category: 'Backend', size: 'small', icon: 'Dj', color: '#092E20' },
	{ name: 'PostgreSQL', category: 'Database', size: 'large', icon: '🐘', color: '#4169E1' },
	{ name: 'Supabase', category: 'Database', size: 'medium', icon: 'S', color: '#3FCF8E' },
	{ name: 'pgvector', category: 'Database', size: 'medium', icon: '↗', color: '#4169E1' },
	{ name: 'OpenAI API', category: 'AI', size: 'large', icon: '◎', color: '#36322F' },
	{ name: 'Function calling', category: 'AI', size: 'medium', icon: 'ƒ', color: '#36322F' },
	{ name: 'RAG', category: 'AI', size: 'medium', icon: '⌕', color: '#36322F' },
	{ name: 'AWS', category: 'Cloud', size: 'medium', icon: '☁', color: '#FF9900' },
	{ name: 'Cloudflare', category: 'Cloud', size: 'small', icon: '☁', color: '#F38020' },
	{ name: 'Docker', category: 'DevOps', size: 'medium', icon: '🐳', color: '#2496ED' },
	{ name: 'GitHub Actions', category: 'DevOps', size: 'medium', icon: '▶', color: '#2088FF' },
	{ name: 'Sentry', category: 'DevOps', size: 'medium', icon: '△', color: '#362D59' },
	{ name: 'Playwright', category: 'Testing', size: 'medium', icon: '🎭', color: '#2EAD33' },
	{ name: 'Vitest', category: 'Testing', size: 'medium', icon: 'V', color: '#729B1B' },
	{ name: 'pytest', category: 'Testing', size: 'medium', icon: '✓', color: '#3776AB' }
];

export const skillCategories = {
	frontend: [
		'TypeScript',
		'SvelteKit',
		'React',
		'Next.js',
		'Tailwind CSS',
		'React Native',
		'Capacitor'
	],
	backend: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'Django', 'SQL', 'PostgreSQL', 'pgvector'],
	ai: ['OpenAI API', 'Function calling', 'Retrieval-augmented generation (RAG)'],
	tools: [
		'AWS',
		'Docker',
		'GitHub Actions',
		'Cloudflare',
		'Sentry',
		'Playwright',
		'Vitest',
		'pytest'
	]
} as const;

// ============================================
// LANGUAGES
// ============================================

export interface Language {
	name: string;
	proficiency: 'Native' | 'Fluent' | 'Professional' | 'Limited Working';
	flag: string;
}

export const languages: Language[] = [
	{ name: 'English', proficiency: 'Native', flag: '🇺🇸' },
	{ name: 'Spanish', proficiency: 'Native', flag: '🇲🇽' },
	{ name: 'French', proficiency: 'Limited Working', flag: '🇫🇷' }
];

// ============================================
// PROFESSIONAL EXPERIENCE
// ============================================

export interface Experience {
	company: string;
	role: string;
	type?: 'Full-time' | 'Internship' | 'Contract';
	location: string;
	locationType: 'Remote' | 'On-site' | 'Hybrid';
	period: string;
	summary: string;
	projectId?: string;
	highlights: string[];
	technologies: string[];
}

export const experiences: Experience[] = [
	{
		company: personalInfo.employer,
		role: 'Full-Stack Engineer',
		location: 'Paris, France',
		locationType: 'Remote',
		period: 'Jul 2026 – Present',
		projectId: 'level8',
		summary:
			'I own the player app for French football academies. I shipped versions 1.0 through 1.3 on iOS and Android and built the tools staff use to invite players and share performance data.',
		highlights: [
			'I own the player app for French football academies. I shipped versions 1.0 through 1.3 to the App Store and Google Play.',
			'I built roster invitations, Apple and Google sign-in, and push notifications with delivery tracking for each device.',
			'I added measurement history to the staff app so coaches can see how a player’s latest reading compares with earlier ones.'
		],
		technologies: ['TypeScript', 'SvelteKit', 'Capacitor', 'FastAPI', 'PostgreSQL', 'Sentry']
	},
	{
		company: 'CityFront AI',
		role: 'Full-Stack Engineer',
		location: 'Dallas, USA',
		locationType: 'Remote',
		period: 'Jan 2025 – Jul 2026',
		projectId: 'echo',
		summary:
			'I managed four apps serving over 4,000 residents across US cities. I led a backend migration that cut the time to bring a new city online from two weeks to under 72 hours.',
		highlights: [
			'I was responsible for four apps serving over 4,000 residents across US cities and handling about 52 service requests a day.',
			'I led the migration from AWS serverless services to NestJS and PostgreSQL. Moving city-specific setup into configuration cut onboarding from two weeks to under 72 hours.',
			'I launched AskEcho on the McKinney resident portal and mentored a junior developer and an intern.'
		],
		technologies: ['TypeScript', 'React Native', 'NestJS', 'PostgreSQL', 'Docker', 'OpenAI API']
	},
	{
		company: 'John Deere',
		role: 'Embedded Software Developer Intern',
		type: 'Internship',
		location: 'Monterrey, Mexico',
		locationType: 'On-site',
		period: 'Feb 2024 – Aug 2024',
		summary:
			'I wrote tractor diagnostic alerts in C and C++ and tested them on hardware-in-the-loop rigs across three production releases.',
		highlights: [
			'I wrote onboard diagnostic alerts for tractors and tested them on hardware-in-the-loop rigs across three production releases.'
		],
		technologies: ['C', 'C++', 'Embedded systems']
	}
];

// ============================================
// CASE STUDIES
// ============================================

export interface CaseStudy {
	problem: string;
	approach: string;
	solution: string;
	outcome: string;
	screenshots: string[];
	codeSnippets: string[];
}

// ============================================
// PROJECTS
// ============================================

export type ProjectLayoutType = 'editorial' | 'data' | 'immersive' | 'compact';

export type ProjectCategory = 'startup' | 'client' | 'personal';

export interface Project {
	id: string;
	title: string;
	subtitle: string;
	description: string;
	longDescription?: string;
	year: string;
	tags: string[];
	color: string;
	image?: string;
	images?: string[];
	video?: string;
	href?: string;
	metrics?: { label: string; value: string }[];
	layoutType: ProjectLayoutType;
	/** Which slice of work this belongs to — drives the /work page filter. */
	category: ProjectCategory;
	/** Featured projects get the full editorial layouts on the home page. */
	featured: boolean;
	caseStudy: CaseStudy;
}

export const knotUrl = 'https://knot.tonta.mx/en/';

export const projects: Project[] = [
	{
		id: 'level8',
		title: 'Level8',
		subtitle: 'Full-Stack Engineer',
		year: '2026–present',
		description:
			'I build the iOS and Android app that players at French football academies use to check in and track their progress.',
		tags: ['SvelteKit', 'Capacitor', 'FastAPI', 'PostgreSQL', 'Sentry'],
		color: '#A8D5BA',
		layoutType: 'immersive',
		category: 'client',
		featured: true,
		href: 'https://www.level-8.io/',
		metrics: [{ value: 'v1.0–1.3', label: 'on the App Store and Google Play' }],
		caseStudy: {
			problem:
				'Sending an invitation tells a coach very little. Did the player manage to sign in? Will a reminder reach their phone?',
			approach:
				'I tracked the steps from invitation to first sign-in. The team can now see how many players complete the process after a coach invites them.',
			solution:
				'I built a notification queue in PostgreSQL. The API saves each message with the event that triggered it. A background worker tracks delivery for each device and alerts the team if retries run out.',
			outcome:
				'I shipped versions 1.0 through 1.3 on the App Store and Google Play. Each release goes through automated tests, and Sentry reports crashes after rollout.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'knot',
		title: 'Knot',
		subtitle: 'Founder',
		year: '2026–present',
		description:
			'I founded a bilingual wedding planner. Couples can send WhatsApp invitations and track RSVPs for each event.',
		tags: ['SvelteKit', 'FastAPI', 'PostgreSQL', 'Stripe', 'WhatsApp Cloud API'],
		color: '#C9A84C',
		image: KnotImage,
		layoutType: 'data',
		category: 'startup',
		featured: true,
		href: knotUrl,
		metrics: [{ value: '3', label: 'people on the team' }],
		caseStudy: {
			problem:
				'A guest might attend the ceremony but miss the reception. A single yes or no beside their name leaves the couple guessing how many people to expect at each event.',
			approach:
				'I built Knot around a shared guest list and separate events. Couples choose who to invite to each event. Guests follow a link to reply in English or Spanish.',
			solution:
				'I connected the SvelteKit app to a FastAPI backend and PostgreSQL. I added billing through Stripe and WhatsApp invitations through Meta’s Cloud API, including consent and opt-out handling.',
			outcome:
				'Knot is live in public alpha. I started it in March 2026 and now work on it with two teammates.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'echo',
		title: 'AskEcho',
		subtitle: 'CityFront AI',
		year: '2025–2026',
		description:
			'I built an AI assistant that answers questions from city documents and helps residents file service requests without leaving the conversation.',
		tags: ['SvelteKit', 'Python', 'OpenAI API', 'Function calling', 'RAG'],
		color: '#D4E0D8',
		image: AskEchoImage,
		layoutType: 'editorial',
		category: 'client',
		featured: false,
		metrics: [
			{ value: '5 KB', label: 'widget loader' },
			{ value: '1', label: 'script tag' }
		],
		caseStudy: {
			problem:
				'A resident might need to look up a city rule or report a pothole. Answering the question takes a document search. Reporting the pothole takes a work order.',
			approach:
				'I used OpenAI function calling to route questions to the right tool. The assistant searches the city’s documents for answers or collects the details needed to file a request.',
			solution:
				'I kept each city’s data separate and built adapters for different work order systems. A 5 KB loader opens the assistant in an isolated frame and streams the reply into the page.',
			outcome:
				'I launched AskEcho on the McKinney resident portal. City teams can add the widget to an existing website with one script tag.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'vvf',
		title: 'VVF',
		subtitle: 'Manufacturing',
		year: '2025',
		description:
			'I built the production and inventory system for a garment manufacturer in Monterrey.',
		tags: ['SvelteKit', 'Supabase', 'PostgreSQL'],
		color: '#7D9C8B',
		layoutType: 'compact',
		category: 'client',
		featured: false,
		caseStudy: {
			problem:
				'The team needed to know what goes into each garment and which facility has the materials to make it.',
			approach:
				'I connected the product catalog to bills of materials and kept separate stock records for each facility.',
			solution:
				'I built the app in SvelteKit and used Supabase to control who can change materials, log production, and update inventory.',
			outcome:
				'The manufacturer uses the system to manage materials, production, and stock across facilities.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'coppel',
		title: 'Wireless Pick-to-Light',
		subtitle: 'Coppel',
		year: '2025',
		description:
			'I led the team that built wireless shelf lights to guide warehouse staff to the right item.',
		tags: ['ESP32', 'MQTT', 'FastAPI'],
		color: '#CC8B65',
		layoutType: 'compact',
		category: 'client',
		featured: false,
		caseStudy: {
			problem:
				'Coppel wanted to reduce the cost of installing the lights that guide warehouse staff to the right shelf.',
			approach:
				'Our team replaced the wired control connection with wireless messages. Each controller listens for instructions for its picking location.',
			solution:
				'We used a FastAPI service to send MQTT messages to ESP32 controllers that switch on the lights.',
			outcome:
				'Coppel chose our wireless design to replace its wired vendor’s system. The projected installation cost was lower.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'cityfront-311',
		title: '311 service platform',
		subtitle: 'CityFront AI',
		year: '2025–2026',
		description:
			'I led the backend migration and cut the time to bring a new city online from two weeks to under 72 hours.',
		tags: ['NestJS', 'PostgreSQL', 'Docker', 'AWS'],
		color: '#7D9C8B',
		layoutType: 'compact',
		category: 'client',
		featured: false,
		caseStudy: {
			problem:
				'Each city has its own service categories and work order system. Setting up a new city took two weeks.',
			approach:
				'I proposed moving the backend off AWS serverless services and separating city-specific settings from the code shared by every city.',
			solution:
				'I led the migration to NestJS and PostgreSQL in Docker and rebuilt city onboarding around configuration.',
			outcome:
				'We could bring a new city online in under 72 hours. The four apps I managed at CityFront served more than 4,000 residents and handled about 52 service requests a day.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'cityfront-portal',
		title: 'McKinney resident portal',
		subtitle: 'CityFront AI',
		year: '2025–2026',
		description:
			'I built the forms residents use to report problems on public property, schedule services, and follow a request.',
		tags: ['Next.js', 'React', 'TypeScript', 'GraphQL'],
		color: '#CC8B65',
		layoutType: 'compact',
		category: 'client',
		featured: false,
		caseStudy: {
			problem:
				'Reporting a problem and scheduling a service require different information. Residents had to find the right form first.',
			approach:
				'I started each request by asking what the resident needed. Their answer determined which questions appeared next.',
			solution:
				'I connected the forms to McKinney’s service management system so submissions reach the city team responsible for the work.',
			outcome: 'Residents can submit a request and return to the same portal to check its status.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'cityfront-mobile',
		title: 'CityFront Mobile',
		subtitle: 'CityFront AI',
		year: '2025–2026',
		description:
			'I built a mobile app so residents could report an issue when they spotted it and follow up from their phones.',
		tags: ['React Native', 'Expo', 'TypeScript'],
		color: '#36322F',
		layoutType: 'compact',
		category: 'client',
		featured: false,
		caseStudy: {
			problem:
				'Residents often spot problems on public property while they’re away from a computer.',
			approach: 'I brought the portal’s request and status flows to a mobile app.',
			solution:
				'I used React Native and Expo and connected the app to the same 311 backend as the web portal.',
			outcome:
				'Residents can submit a report on their phone and check its status on either platform.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'inkwell',
		title: 'Inkwell',
		subtitle: 'Personal project',
		year: '2025',
		description:
			'I wrote a Go command-line tool that turns RSS and Atom feeds into Markdown notes in my Obsidian vault.',
		tags: ['Go', 'SQLite', 'RSS', 'Atom'],
		color: '#36322F',
		layoutType: 'compact',
		category: 'personal',
		featured: false,
		caseStudy: {
			problem:
				'I wanted to find articles from my feeds alongside my own notes without copying every link by hand.',
			approach: 'I scheduled a feed check and gave each new article its own Markdown file.',
			solution:
				'The Go tool checks several feeds at once. SQLite keeps track of saved items so the next run skips duplicates.',
			outcome:
				'New articles appear in my vault, where I can search them and link them to my other notes.',
			screenshots: [],
			codeSnippets: []
		}
	},
	{
		id: 'tonta',
		title: 'Tonta',
		subtitle: 'Co-founder',
		year: '2025',
		description:
			'My brother and I started a software studio for teams in Latin America and the US. We work in English and Spanish.',
		tags: ['Web development', 'Mobile apps', 'AI integration'],
		color: '#4CA97E',
		image: Tonta01,
		images: [Tonta01, Tonta02, Tonta03],
		href: 'https://tonta.mx',
		layoutType: 'compact',
		category: 'startup',
		featured: false,
		caseStudy: {
			problem:
				'The teams we work with need software that fits the way they already work. A wedding guest list and a factory inventory have very different rules.',
			approach:
				'We start by following one task from beginning to end, including who enters the information and who needs it next.',
			solution:
				'We build the web or mobile app, the API behind it, and the documentation the team needs to maintain it.',
			outcome:
				'One product we built through Tonta is Knot, our bilingual wedding planner. Couples can now use it in public alpha.',
			screenshots: [],
			codeSnippets: []
		}
	}
];

// ============================================
// EDUCATION
// ============================================

export interface Education {
	institution: string;
	degree: string;
	focus?: string;
	location: string;
	period: string;
	gpa?: string;
	type: 'degree' | 'exchange' | 'certification';
}

export const education: Education[] = [
	{
		institution: 'Tecnológico de Monterrey',
		degree: 'B.S. in Innovation and Development Engineering',
		focus: 'Software Solutions',
		location: 'Monterrey, MX',
		period: 'Graduated: July 2025',
		gpa: '4.0',
		type: 'degree'
	},
	{
		institution: 'IÉSEG School of Management',
		degree: 'Exchange Program',
		focus: 'Business & Innovation',
		location: 'Lille, France',
		period: 'Aug 2024 – Dec 2024',
		gpa: '4.0',
		type: 'exchange'
	}
];

// ============================================
// PHILOSOPHY / VALUES
// ============================================

export interface Philosophy {
	number: string;
	title: string;
	description: string;
}

export const philosophies: Philosophy[] = [
	{
		number: '01',
		title: 'Start with the task',
		description:
			'On the Level8 staff app, a coach can tap a measurement to see how it has changed over time.'
	},
	{
		number: '02',
		title: 'Keep city rules in configuration',
		description:
			'At CityFront AI, moving city-specific settings out of the code cut onboarding from two weeks to under 72 hours.'
	},
	{
		number: '03',
		title: 'Follow a message to the device',
		description:
			'At Level8, I track notification delivery for each device so the team can see which attempts failed.'
	}
];

// ============================================
// TIMELINE
// ============================================

export interface TimelineItem {
	year: string;
	endYear?: string;
	current?: boolean;
	title: string;
	company: string;
	description: string;
	type: 'work' | 'education' | 'milestone';
}

export const timelineData: TimelineItem[] = [
	{
		year: 'Aug 2021',
		endYear: 'Jul 2025',
		title: 'B.S. in Innovation and Development Engineering',
		company: 'Tecnológico de Monterrey',
		description: 'I graduated summa cum laude with a 4.0 GPA.',
		type: 'education'
	},
	{
		year: 'Feb 2024',
		endYear: 'Aug 2024',
		title: 'Embedded Software Developer Intern',
		company: 'John Deere',
		description:
			'I wrote tractor diagnostic alerts in C and C++ and tested them on hardware-in-the-loop rigs across three production releases.',
		type: 'work'
	},
	{
		year: 'Aug 2024',
		endYear: 'Dec 2024',
		title: 'Exchange student',
		company: 'IÉSEG School of Management',
		description: 'I studied business and innovation in Lille, France.',
		type: 'education'
	},
	{
		year: 'Jan 2025',
		endYear: 'Jul 2026',
		title: 'Full-Stack Engineer',
		company: 'CityFront AI',
		description:
			'I managed four apps serving over 4,000 residents across US cities. I led the backend migration that cut city onboarding from two weeks to under 72 hours and mentored a junior developer and an intern.',
		type: 'work'
	},
	{
		year: 'Jun 2025',
		title: 'Capstone lead',
		company: 'Coppel',
		description:
			'Coppel chose our wireless shelf lights to replace its wired system. We projected a lower installation cost.',
		type: 'milestone'
	},
	{
		year: 'Mar 2026',
		current: true,
		title: 'Founder',
		company: 'Knot',
		description:
			'I started Knot and built the guest list, RSVP links, WhatsApp invitations, and billing. We’re now a team of three.',
		type: 'milestone'
	},
	{
		year: 'Jul 2026',
		current: true,
		title: 'Full-Stack Engineer',
		company: personalInfo.employer,
		description:
			'I own the player app and build tools for academy staff. I added a history view to the mobile journal so a coach can tap a measurement, see the trend, and open the session behind any reading.',
		type: 'work'
	}
];

// ============================================
// NAVIGATION
// ============================================

// One canonical nav, identical on every route. The brand mark is "Home";
// "Work" always means the full archive at /work (selected work on the
// landing page is reachable by scrolling). CTA handles Contact.
export const navLinks = [
	{ label: 'Work', href: '/work' },
	{ label: 'Experience', href: '/experience' },
	{ label: 'Writing', href: '/blog' }
] as const;

// ============================================
// META / SEO
// ============================================

// Canonical production origin — used for SEO canonical URLs, Open Graph,
// sitemap, and RSS. Keep in sync with the deployed domain.
export const siteUrl = 'https://santiagovqz.com';

export const meta = {
	title: 'Santiago Vázquez Villarreal | Full-Stack Engineer',
	description:
		'Full-stack engineer in Monterrey, Mexico. I build the Level8 player app for football academies and founded Knot, a bilingual wedding planner.',
	writing: 'Essays on software engineering, AI tools, and how they change the way developers work.',
	keywords: [
		'Full-Stack Engineer',
		'Monterrey',
		'TypeScript',
		'Python',
		'SvelteKit',
		'FastAPI',
		'PostgreSQL',
		'Mobile development',
		'AI agents'
	]
} as const;
