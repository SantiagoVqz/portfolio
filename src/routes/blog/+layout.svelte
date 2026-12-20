<script lang="ts">
	import { resolve } from '$app/paths';
	import type { LayoutProps } from './$types';
	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Santiago Vázquez · Writing"
		href={resolve('/blog/rss.xml')}
	/>
</svelte:head>
<main id="main-content" class="wrap">
	{@render children()}
</main>

<style>
	main {
		max-width: 760px;
		padding: var(--gap) 0;
		min-height: 75vh;
		font-family: 'Public Sans', sans-serif;
		font-weight: 440;
	}
</style>
