<script lang="ts">
	import { asset } from '$app/paths';
	import type { Project } from '$lib/constants';
	let { project, standalone = false }: { project: Project; standalone?: boolean } = $props();
	const parts = [
		['problem', 'The problem'],
		['approach', 'Approach'],
		['solution', 'What I built'],
		['outcome', 'Outcome']
	] as const;
</script>

<article class="study">
	<p class="credit">{project.subtitle} · {project.year}</p>
	<svelte:element this={standalone ? 'h1' : 'h2'} class="case-title" id="case-title"
		>{project.title}</svelte:element
	>
	<p class="summary">{project.description}</p>
	{#if project.href}
		<div class="actions">
			<a href={project.href} class="ts-button" target="_blank" rel="external noopener noreferrer"
				>Visit {project.title} ↗</a
			>
			{#if project.id === 'level8'}
				<a href="https://apps.apple.com/app/level-8/id6793337718" class="text-link">App Store</a>
				<a href="https://play.google.com/store/apps/details?id=com.level8.app" class="text-link"
					>Google Play</a
				>
			{/if}
		</div>
	{/if}
	{#if project.id === 'level8' || project.id === 'knot'}
		<img
			class="cover"
			src={project.id === 'level8' ? asset('/cima/level8.webp') : asset('/cima/knot.webp')}
			alt=""
			width="1200"
			height="800"
		/>
	{:else if project.image}
		{#each project.images ?? [project.image] as src, i (src)}
			<img {src} alt="{project.title} interface {i + 1}" loading="lazy" />
		{/each}
	{/if}
	<p class="tags">{project.tags.join(' · ')}</p>
	{#each parts as [key, label] (key)}
		<h3>{label}</h3>
		<p>{project.caseStudy[key]}</p>
	{/each}
</article>

<style>
	.study {
		font-family: var(--body);
		line-height: 1.65;
	}
	.credit,
	.tags {
		font-size: 0.93rem;
		color: var(--blue);
		font-weight: 560;
	}
	.tags {
		margin-top: 1.65rem;
	}
	.case-title {
		letter-spacing: -0.045em;
		font-weight: 640;
		line-height: 1.12;
		font-size: clamp(2.3rem, 5vw, 3.5rem);
		margin: 0.55rem 0 1.25rem;
	}
	h3 {
		font-size: 1.5rem;
		margin: 2rem 0 0.5rem;
	}
	p {
		font-size: 1.09rem;
		color: var(--muted);
	}
	.summary {
		font-size: clamp(1.12rem, 2vw, 1.32rem);
		color: var(--ink);
	}
	img {
		width: 100%;
		margin-top: 1.75rem;
		border-radius: 12px;
	}
	.cover {
		height: auto;
		aspect-ratio: 1.85;
		object-fit: cover;
	}
</style>
