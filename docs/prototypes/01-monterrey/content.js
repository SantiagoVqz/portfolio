window.prototypeContent = {
	roles: [
		{
			company: 'Level8',
			title: 'Full-Stack Engineer',
			dates: 'Jul 2026 – Present',
			project: 'level8',
			text: 'I own the player app for French football academies. I shipped versions 1.0 through 1.3 on iOS and Android and built the tools staff use to invite players and share performance data.'
		},
		{
			company: 'CityFront AI',
			title: 'Full-Stack Engineer',
			dates: 'Jan 2025 – Jul 2026',
			project: 'cityfront',
			text: 'I managed four apps serving over 4,000 residents across US cities. I led a backend migration that cut the time to bring a new city online from two weeks to under 72 hours.'
		},
		{
			company: 'John Deere',
			title: 'Embedded Software Intern',
			dates: 'Feb – Aug 2024',
			project: '',
			text: 'I wrote tractor diagnostic alerts in C and C++ and tested them on hardware-in-the-loop rigs across three production releases.'
		}
	],
	skills: [
		['Web & mobile', 'TypeScript, SvelteKit, React, Next.js, React Native, Capacitor'],
		['Backend & data', 'Python, FastAPI, Node.js, NestJS, Django, PostgreSQL, SQL'],
		['Applied AI', 'OpenAI API, function calling, retrieval-augmented generation (RAG), pgvector'],
		[
			'Delivery & testing',
			'AWS, Docker, Cloudflare, GitHub Actions, Playwright, Vitest, pytest, Sentry'
		]
	],
	projects: [
		{
			id: 'level8',
			title: 'Level8',
			category: 'client',
			role: 'Full-Stack Engineer',
			summary:
				'I build the iOS and Android app that players at French football academies use to check in and follow their progress.',
			stack: ['SvelteKit', 'Capacitor', 'FastAPI', 'PostgreSQL'],
			cover: 'assets/level8.jpg',
			links: [
				['Visit Level8', 'https://www.level-8.io/'],
				['App Store', 'https://apps.apple.com/app/level-8/id6793337718'],
				['Google Play', 'https://play.google.com/store/apps/details?id=com.level8.app']
			],
			sections: [
				[
					'From the roster to the first check-in',
					'A coach can invite a whole roster at once. I rebuilt the sign-in flow so players can accept an invitation with Google or Apple. I also added a way to measure how many invited players make it to their first sign-in.'
				],
				[
					'A measurement in context',
					'Staff used to see a single reading in a player’s mobile journal. Now they can tap it to see the change since the last reading, the trend, and the individual measurements behind it. I built the API and the mobile view for that history.'
				],
				[
					'Tracking each notification',
					'A player can use more than one device. I built a queue that records each notification alongside the event that triggered it, then tracks delivery separately for each device. If retries run out, the team gets an alert.'
				],
				[
					'Releasing on two platforms',
					'I shipped versions 1.0 through 1.3 to the App Store and Google Play. I added crash monitoring and automated checks that must pass before release. I also worked on both SvelteKit web apps, including voice comments on surveys and English and French translations.'
				]
			]
		},
		{
			id: 'knot',
			title: 'Knot',
			category: 'startup',
			role: 'Founder & Engineer',
			summary:
				'I founded a wedding planner that lets couples invite guests on WhatsApp and track RSVPs in English and Spanish.',
			stack: ['SvelteKit', 'FastAPI', 'PostgreSQL', 'Stripe', 'WhatsApp Cloud API'],
			cover: 'assets/knot.jpg',
			links: [['Visit Knot', 'https://knot.tonta.mx/en/']],
			sections: [
				[
					'One guest list, several events',
					'A guest might come to the ceremony and skip the reception. I built Knot around individual events so couples can see who’s coming to each part of the wedding. Guests reply through a link, in English or Spanish.'
				],
				[
					'Invitations on WhatsApp',
					'I connected Knot to Meta’s WhatsApp Cloud API. The invitation flow records consent and lets guests opt out of future messages. Couples can follow responses in the same place they manage the guest list.'
				],
				[
					'From first commit to public alpha',
					'I started Knot in March 2026 and built the web app, API, and billing with Stripe. Knot is live in public alpha, and we’re now a team of three.'
				]
			]
		},
		{
			id: 'cityfront',
			title: 'CityFront AI',
			category: 'client',
			role: 'Full-Stack Engineer',
			summary:
				'I built AskEcho, an AI assistant that helps residents find city information and file service requests.',
			stack: ['TypeScript', 'NestJS', 'PostgreSQL', 'OpenAI API', 'Docker', 'React Native'],
			sections: [
				[
					'From a question to a work order',
					'Some residents need an answer from a city document. Others need someone to fix a problem. I built the system that routes each request to document search or a work order using OpenAI function calling. Each city’s records stay separate.'
				],
				[
					'Adding AskEcho to a city website',
					'I launched the assistant on the McKinney resident portal. One script tag loads a 5 KB file that opens the chat in an isolated frame. Residents see the answer as it arrives.'
				],
				[
					'Bringing a new city online',
					'I proposed and led the move from AWS serverless services to NestJS and PostgreSQL in Docker. I moved city-specific setup into configuration, cutting onboarding from two weeks to under 72 hours. Across four apps, we served over 4,000 residents and handled about 52 requests a day.'
				]
			]
		},
		{
			id: 'vvf',
			title: 'VVF',
			category: 'client',
			role: 'Full-Stack Developer',
			summary:
				'I built the inventory and production system for a garment manufacturer in Monterrey.',
			stack: ['SvelteKit', 'Supabase', 'PostgreSQL'],
			sections: [
				[
					'What goes into a garment',
					'I connected the product catalog to bills of materials. The team can look up a garment and see the materials needed to make it.'
				],
				[
					'Where the stock sits',
					'The manufacturer works across several facilities. I built separate inventory records for each location and added role-based access for staff who log production and manage materials. The team uses the system in production.'
				]
			]
		},
		{
			id: 'coppel',
			title: 'Wireless Pick-to-Light',
			category: 'client',
			role: 'Capstone Lead',
			summary:
				'I led a team that built a wireless system to guide warehouse staff to the right shelf at Coppel.',
			stack: ['ESP32', 'MQTT', 'FastAPI'],
			sections: [
				[
					'Lighting up a picking location',
					'Our capstone team used ESP32 controllers and MQTT messages to switch on lights at picking locations. A FastAPI service connected the warehouse workflow to the devices.'
				],
				[
					'Replacing a wired system',
					'I led the project at Tecnológico de Monterrey. Coppel chose our wireless design to replace the wired vendor’s system. The projected cost of installation was lower.'
				]
			]
		},
		{
			id: 'inkwell',
			title: 'Inkwell',
			category: 'personal',
			role: 'Developer',
			summary:
				'I wrote a command-line tool that turns RSS and Atom feeds into notes in my Obsidian vault.',
			stack: ['Go', 'SQLite', 'RSS', 'Atom'],
			sections: [
				[
					'Reading on my own schedule',
					'I wanted new articles to show up alongside my own notes. I built a Go command-line tool that checks several feeds at once and writes each new item as a Markdown file.'
				],
				[
					'Keeping one copy',
					'A scheduled job often sees the same articles several days in a row. I use SQLite to track items I’ve saved so another run won’t fill my vault with duplicates.'
				]
			]
		},
		{
			id: 'tonta',
			title: 'Tonta',
			category: 'startup',
			role: 'Co-founder',
			summary:
				'My brother and I started a bilingual software studio for teams in Latin America and the US.',
			stack: ['Web development', 'Mobile development', 'AI integration'],
			links: [['Visit Tonta', 'https://tonta.mx']],
			sections: [
				[
					'Working in two languages',
					'My brother and I work with teams in English and Spanish. Our work spans web apps, mobile apps, and integrations with AI services.'
				],
				[
					'Building our own product',
					'Knot is the wedding planner I founded through Tonta. It brings together the guest list, WhatsApp invitations, and responses for each event.'
				]
			]
		}
	]
};
