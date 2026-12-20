<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import {
		personalInfo,
		projects,
		languages,
		technicalSkills,
		meta,
		siteUrl
	} from '$lib/constants';
	import type { PageProps } from './$types';
	import ProjectLink from '$lib/components/ProjectLink.svelte';
	import ProjectList from '$lib/components/ProjectList.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import DownloadCV from '$lib/components/DownloadCV.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import './home.css';

	let { data }: PageProps = $props();
	function showArchive(event: ToggleEvent & { currentTarget: HTMLDetailsElement }) {
		if (!event.currentTarget.open) return;
		const list = event.currentTarget.querySelector<HTMLElement>('#other');
		list?.focus({ preventScroll: true });
		list?.scrollIntoView({ block: 'start' });
	}
	const featured = projects.filter((p) => p.featured);
	const archive = projects.filter((p) => !p.featured);
	const date = new Intl.DateTimeFormat('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC'
	});

	function revealSections(main: HTMLElement) {
		if (
			!('IntersectionObserver' in window) ||
			matchMedia('(prefers-reduced-motion: reduce)').matches
		)
			return;
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('entered');
				observer.unobserve(entry.target);
			}
		});
		main.querySelectorAll('section.block').forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}

	const homeJsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'ProfilePage',
			name: meta.title,
			url: siteUrl + '/',
			mainEntity: {
				'@type': 'Person',
				name: personalInfo.name,
				alternateName: personalInfo.shortName,
				url: siteUrl,
				image: `${siteUrl}/memoji.png`,
				jobTitle: personalInfo.title,
				description: meta.description,
				email: `mailto:${personalInfo.email}`,
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Monterrey',
					addressCountry: 'MX'
				},
				worksFor: {
					'@type': 'Organization',
					name: personalInfo.employer,
					url: 'https://www.level-8.io/'
				},
				alumniOf: {
					'@type': 'CollegeOrUniversity',
					name: 'Tecnológico de Monterrey'
				},
				sameAs: [personalInfo.social.github, personalInfo.social.linkedin],
				knowsLanguage: languages.map((language) => language.name),
				knowsAbout: technicalSkills.map((skill) => skill.name)
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: personalInfo.name,
			url: siteUrl,
			description: meta.description,
			author: { '@type': 'Person', name: personalInfo.name }
		}
	];
</script>

<Seo
	title={meta.title}
	description={meta.description}
	path="/"
	keywords={[
		...meta.keywords,
		'Software Developer',
		'AI',
		'IoT',
		'Monterrey',
		'Mexico',
		personalInfo.name
	]}
	image="/memoji.png"
	jsonLd={homeJsonLd}
/>

<svelte:head><link rel="preload" href={asset('/cima/monterrey.webp')} as="image" /></svelte:head>
<CommandPalette />
<main id="main-content" class="portfolio" {@attach revealSections}>
	<section id="hero" class="wrap lead">
		<div class="bio">
			<span class="role">Full-stack engineer</span>
			<h1 class="ts-title">Santiago<br />Vázquez<span>.</span></h1>
			<p>
				I build the player app for football academies at
				<ProjectLink id="level8">Level8</ProjectLink>. I also founded
				<ProjectLink id="knot">Knot</ProjectLink>, a wedding planner in English and Spanish.
			</p>
			<div class="actions">
				<a class="ts-button" href="mailto:{personalInfo.email}">Get in touch</a><DownloadCV />
			</div>
		</div>
		<div>
			<figure class="canvas">
				<img
					class="mountain"
					src={asset('/cima/monterrey.webp')}
					fetchpriority="high"
					width="1400"
					height="840"
					alt="Blue print of the mountains of Monterrey"
				/>
			</figure>
			<div class="location">
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					aria-hidden="true"
				>
					<circle cx="12" cy="10" r="3" />
					<path d="M20 10q0 4-8 12-8-8-8-12a8 8 0 1 1 16 0Z" /></svg
				>{personalInfo.location} <span>25.69° N &nbsp; 100.32° W</span>
			</div>
		</div>
	</section>
	{#snippet arrow()}<svg
			aria-hidden="true"
			width="20"
			height="20"
			viewBox="0 0 24 24"
			stroke="currentColor"
			stroke-width="2"
			fill="none"
		>
			<path d="M5 19 19 5 M5 5h14v14" /></svg
		>{/snippet}
	<section id="work" class="wrap work block">
		<div class="section-head">
			<h2>Selected work</h2>
		</div>
		<div class="pair">
			{#each featured as project (project.id)}
				<ProjectLink id={project.id}>
					<span class="photo {project.id}" aria-hidden="true">
						{#if project.id === 'level8'}
							<img class="back" src={asset('/cima/level8.webp')} width="1200" height="800" alt="" />
							<img class="wordmark" src={asset('/cima/level8.svg')} alt="" />
						{:else}
							<img class="back" src={asset('/cima/knot.webp')} width="1200" height="800" alt="" />
							<span class="knot-logo">Knot</span>
						{/if}
					</span>
					<strong>{project.title} {@render arrow()}</strong>
					<span class="desc">{project.description}</span>
				</ProjectLink>
			{/each}
		</div>
		<details id="archive" ontoggle={showArchive}>
			<summary class="allwork">All projects <span aria-hidden="true">+</span></summary>
			<div id="other" tabindex="-1">
				<div class="section-head">
					<h3>More projects</h3>
					<a href={resolve('/work')}>Browse by category {@render arrow()}</a>
				</div>
				<ProjectList items={archive} />
			</div>
		</details>
	</section>
	<Experience />
	<section id="skills" class="wrap block">
		<h2 id="tools">Technical skills</h2>
		<div class="tools">
			<div>
				<svg
					width="31"
					height="31"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					fill="none"
					aria-hidden="true"
				>
					<path d="M3 5h18v14H3z M3 9h18M7 7h.2M10 7h.2M10 12l-2 2 2 2M14 12l2 2-2 2" />
				</svg>
				<h3>Web & mobile</h3>
				<p>TypeScript, SvelteKit, React, Next.js, React Native, Capacitor</p>
			</div>
			<div>
				<svg
					width="31"
					height="31"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					fill="none"
					aria-hidden="true"
				>
					<path d="M4 6c0-5 16-5 16 0S4 11 4 6 M4 6v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0" />
				</svg>
				<h3>Backend & data</h3>
				<p>Python, FastAPI, NestJS, PostgreSQL, Supabase</p>
			</div>
			<div>
				<svg
					width="31"
					height="31"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					fill="none"
					aria-hidden="true"
				>
					<path d="M4 12l8-9 8 9-8 9z M4 12h16 M12 3v18 M2 5h3M19 19h3" />
				</svg>
				<h3>Applied AI</h3>
				<p>OpenAI API, function calling, retrieval-augmented generation, pgvector</p>
			</div>
			<div>
				<svg
					width="31"
					height="31"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					fill="none"
					aria-hidden="true"
				>
					<path d="M3 13h4l3-8 4 14 3-9 2 3h2" />
				</svg>
				<h3>Testing & delivery</h3>
				<p>Playwright, pytest, Vitest, Docker, GitHub Actions, Sentry</p>
			</div>
		</div>
	</section>
	<div class="insight">
		<section class="wrap block" id="studio">
			<h2>Inside the work</h2>
			<div class="lens">
				<div class="product">
					<div class="screens">
						<img
							alt="A player’s schedule in Level8 showing a morning check-in and training session"
							src={asset('/cima/today.webp')}
							loading="lazy"
						/>
					</div>
				</div>
				<div class="feature-story">
					<h3>From the roster to the first check-in</h3>
					<p>
						A coach can invite the whole team at once. I rebuilt the onboarding flow so each player
						can join with Apple or Google and added a way to track how many make it to their first
						sign-in.
					</p>
					<ProjectLink class="case-link" id="level8">Read the Level8 case study</ProjectLink>
				</div>
			</div>
		</section>
	</div>
	<section class="wrap block" id="writing">
		<div class="section-head">
			<h2>Selected writing</h2>
			<a href={resolve('/blog')}>All posts {@render arrow()}</a>
		</div>
		<div class="essays">
			{#each data.writing as post (post.slug)}
				<a href={resolve('/blog/[slug]', { slug: post.slug })}>
					<div class="cover">
						<img src={asset(post.image)} width="1200" height="800" alt="" loading="lazy" />
					</div>
					<div class="caption">
						<time datetime={post.date}>{date.format(new Date(post.date))}</time>
						<h3>{post.title}</h3>
					</div>
				</a>
			{/each}
		</div>
	</section>
	<div class="wrap">
		<section class="split education block">
			<h2>Education</h2>
			<div>
				<p>
					I graduated summa cum laude in Innovation and Development Engineering from Tecnológico de
					Monterrey in 2025. I spent a semester studying business and innovation at IÉSEG in Lille,
					France.
				</p>
				<p>I speak Spanish, English, and French.</p>
			</div>
		</section>
	</div>
</main>
