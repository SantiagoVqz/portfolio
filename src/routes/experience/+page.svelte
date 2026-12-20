<script lang="ts">
	import DownloadCV from '$lib/components/DownloadCV.svelte';
	import ProjectLink from '$lib/components/ProjectLink.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { experiences, education, personalInfo, siteUrl } from '$lib/constants';
</script>

<Seo
	title="Experience | {personalInfo.shortName}"
	path="/experience"
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		url: siteUrl + '/experience',
		mainEntity: {
			'@type': 'Person',
			name: personalInfo.name,
			jobTitle: personalInfo.title,
			worksFor: { '@type': 'Organization', name: personalInfo.employer },
			alumniOf: education.map((school) => ({
				'@type': 'CollegeOrUniversity',
				name: school.institution
			}))
		}
	}}
	description="My engineering work at Level8, CityFront AI and John Deere, from mobile apps for football academies to city services and embedded software."
/>

<main id="main-content" class="wrap experience-page">
	<header>
		<h1>Experience</h1>
		<DownloadCV />
	</header>
	{#each experiences as job (job.company)}
		<article>
			<div>
				<span>{job.period}</span>
				<h2>{job.company}</h2>
				<strong>{job.role}</strong>
				<p>{job.location} · {job.locationType}</p>
			</div>
			<div>
				{#each job.highlights as highlight (highlight)}
					<p>{highlight}</p>
				{/each}
				<p class="stack">{job.technologies.join(' · ')}</p>
				{#if job.projectId}
					<ProjectLink id={job.projectId} class="text-link"
						>Read the {job.projectId === 'echo' ? 'AskEcho' : job.company} case study ↗</ProjectLink
					>
				{/if}
			</div>
		</article>
	{/each}
	<section>
		<h2>Education</h2>
		<div>
			{#each education as school (school.institution)}
				<div class="school">
					<strong>{school.institution}</strong>
					<p>{school.degree} · {school.focus}</p>
					<p>{school.period}</p>
				</div>
			{/each}
		</div>
	</section>
</main>

<style>
	main {
		max-width: 960px;
		padding: var(--gap) 0;
		font:
			440 1.05rem/1.6 'Public Sans',
			sans-serif;
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem;
		flex-wrap: wrap;
		margin-bottom: 3rem;
		color: var(--blue);
		font-weight: 600;
	}
	h1 {
		color: var(--ink);
		font: 620 clamp(2.75rem, 8vw, 4.5rem)/1 var(--font-headline);
		letter-spacing: var(--tracking-tight);
	}
	article,
	section {
		display: grid;
		grid-template-columns: 36% 1fr;
		gap: 5%;
		border-top: 1px solid var(--line);
		padding: clamp(2rem, 5vw, 3.5rem) 0;
	}
	section {
		padding-bottom: 0;
	}
	h2 {
		font-size: clamp(2rem, 4vw, 2.65rem);
	}
	article h2 {
		margin: 0.5rem 0 0.85rem;
	}
	span {
		color: var(--blue);
		font-size: 0.94rem;
	}
	strong {
		font-weight: 630;
	}
	p {
		color: var(--muted);
	}
	p + p,
	.stack {
		margin-top: 1rem;
	}
	strong + p,
	.school p + p {
		font-size: 0.95rem;
		margin-top: 0.3rem;
	}
	.school + .school {
		margin-top: 1.65rem;
	}
	.stack {
		font-size: 0.95rem;
		margin-bottom: 1rem;
	}
	@media (max-width: 730px) {
		article,
		section {
			grid-template-columns: 1fr;
			gap: 1.4rem;
		}
		header {
			margin-bottom: 2rem;
		}
	}
</style>
