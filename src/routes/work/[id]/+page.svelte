<script lang="ts">
	import { resolve } from '$app/paths';
	import CaseStudy from '$lib/components/CaseStudy.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { personalInfo, siteUrl } from '$lib/constants';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const project = $derived(data.project);
</script>

<Seo
	title="{project.title} | {personalInfo.shortName}"
	path="/work/{project.id}"
	description={project.description}
	keywords={project.tags}
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: project.title,
		description: project.description,
		url: siteUrl + '/work/' + project.id,
		author: { '@type': 'Person', name: personalInfo.name, url: siteUrl }
	}}
	image={project.id === 'level8' || project.id === 'knot'
		? '/cima/' + project.id + '.webp'
		: undefined}
/>
<main id="main-content" class="wrap">
	<a class="text-link" href={resolve('/work')}>← All projects</a>
	<CaseStudy {project} standalone />
</main>

<style>
	main {
		max-width: 760px;
		padding: var(--gap) 0;
	}
	a {
		display: inline-block;
		margin-bottom: 2rem;
	}
</style>
