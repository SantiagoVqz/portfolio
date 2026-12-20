<script lang="ts">
	import { resolve } from '$app/paths';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import ProjectList from '$lib/components/ProjectList.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { projects, meta, siteUrl } from '$lib/constants';
	import type { ProjectCategory } from '$lib/constants/profile';
	// Filter options. Order is intentional — most prominent work first.
	const filters: { label: string; value: ProjectCategory | 'all' }[] = [
		{ label: 'All', value: 'all' },
		{ label: 'Company work', value: 'client' },
		{ label: 'Startups', value: 'startup' },
		{ label: 'Personal', value: 'personal' }
	];

	// The URL query string is the source of truth for the filter, so views are
	// shareable and the back button works. Query params can't be read while
	// prerendering, so the static page renders unfiltered and the client applies
	// the query after hydration.
	const activeCategory = $derived(browser ? page.url.searchParams.get('category') : null);

	const filtered = $derived(
		activeCategory && activeCategory !== 'all'
			? projects.filter((p) => p.category === activeCategory)
			: projects
	);

	function hrefFor(value: ProjectCategory | 'all') {
		return value === 'all' ? '' : `?category=${value}`;
	}

	const pageTitle = 'Software projects | Santiago Vázquez';
	const pageDescription =
		'I built software for football academies at Level8 and city governments at CityFront AI. I also founded Knot, a wedding planner in English and Spanish.';

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: pageTitle,
			description: pageDescription,
			url: `${siteUrl}/work`
		},
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			itemListElement: projects.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: p.title,
				url: `${siteUrl}/work/${p.id}`,
				description: p.description
			}))
		}
	];
</script>

<Seo
	title={pageTitle}
	description={pageDescription}
	path="/work"
	keywords={[...meta.keywords, 'Projects', 'Portfolio', 'Case Studies']}
	{jsonLd}
/>

<main id="main-content" class="wrap work-shell">
	<header class="work-header">
		<span class="eyebrow">Case studies</span>
		<h1>Work</h1>
		<p class="lede">{pageDescription}</p>
	</header>

	<nav class="filter-bar" aria-label="Filter projects by type">
		{#each filters as filter (filter.value)}
			{@const isActive = filter.value === 'all' ? !activeCategory : activeCategory === filter.value}
			<a
				class="filter-chip"
				class:active={isActive}
				aria-current={isActive ? 'true' : undefined}
				href="{resolve('/work')}{hrefFor(filter.value)}"
				data-sveltekit-replacestate
				data-sveltekit-noscroll
				data-cursor-hover
			>
				{filter.label}
			</a>
		{/each}
	</nav>

	{#if filtered.length === 0}
		<p class="empty">No projects match this filter. Choose All to see every project.</p>
	{:else}
		<ProjectList items={filtered} />
	{/if}
</main>

<style>
	.work-shell {
		padding: var(--gap) 0;
		max-width: 960px;
		font-family: 'Public Sans', sans-serif;
		font-weight: 440;
	}
	.work-header {
		margin-bottom: 2.5rem;
	}

	.eyebrow {
		display: inline-block;
		margin-bottom: 1rem;
		font-family: var(--font-data);
		font-size: 0.7rem;
		letter-spacing: var(--tracking-widest, 0.2em);
		text-transform: uppercase;
		color: var(--color-accent-deep, var(--color-accent));
	}

	h1 {
		font-family: var(--font-headline);
		font-size: clamp(2.75rem, 8vw, 4.5rem);
		font-weight: 620;
		line-height: 1;
		letter-spacing: var(--tracking-tight);
		color: var(--color-ink);
		margin: 0 0 1.25rem;
	}

	.lede {
		max-width: 56ch;
		font-size: 1.0625rem;
		line-height: 1.6;
		color: color-mix(in srgb, var(--color-ink) 75%, transparent);
	}

	/* Filter bar */
	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 3rem;
	}

	.filter-chip {
		display: inline-block;
		font-family: var(--font-data);
		font-size: 0.7rem;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		text-decoration: none;
		padding: 0.45rem 0.85rem;
		border-radius: var(--radius-full);
		border: 1px solid color-mix(in srgb, var(--color-ink) 14%, transparent);
		background: transparent;
		color: color-mix(in srgb, var(--color-ink) 65%, transparent);
		cursor: pointer;
		transition:
			background var(--duration-normal) ease,
			color var(--duration-normal) ease,
			border-color var(--duration-normal) ease;
	}

	.filter-chip:hover {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}

	.filter-chip.active {
		background: var(--color-ink);
		border-color: var(--color-ink);
		color: var(--color-base);
	}
</style>
