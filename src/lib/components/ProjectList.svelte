<script lang="ts">
	import type { Project } from '$lib/constants';
	import ProjectLink from './ProjectLink.svelte';
	let { items }: { items: Project[] } = $props();
</script>

<ul class="project-list">
	{#each items as project (project.id)}
		<li>
			<ProjectLink id={project.id} class="project-row">
				<strong>{project.title}</strong>
				<span>{project.subtitle} · {project.year}</span>
				<span aria-hidden="true">↗</span>
			</ProjectLink>
		</li>
	{/each}
</ul>

<style>
	.project-list {
		list-style: none;
	}
	li {
		border-top: 1px solid var(--line);
	}
	li :global(.project-row) {
		display: grid;
		grid-template-columns: 1fr 42% auto;
		align-items: center;
		gap: 1rem;
		padding: 1.45rem 0;
	}
	strong {
		font-weight: 610;
		letter-spacing: -0.03em;
		font-size: clamp(1.2rem, 2vw, 1.55rem);
	}
	span {
		color: var(--muted);
	}
	span:last-child {
		color: var(--blue);
		font-size: 1.4rem;
	}
	@media (max-width: 730px) {
		li :global(.project-row) {
			grid-template-columns: 1fr auto;
			gap: 0.35rem 1rem;
		}
		span {
			grid-column: 1;
			font-size: 0.92rem;
		}
		span:last-child {
			grid-column: 2;
			grid-row: 1/3;
		}
	}
</style>
