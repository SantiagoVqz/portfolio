<script lang="ts">
	import { asset } from '$app/paths';
	import { experiences, projects } from '$lib/constants';
	import ProjectLink from './ProjectLink.svelte';

	const echo = projects.find((p) => p.id === 'echo');
</script>

<div class="career" id="timeline">
	<section class="wrap block" id="experience">
		<h2>Experience</h2>
		<fieldset>
			<legend class="sr-only">Select employer</legend>
			{#each experiences as job, i (job.company)}
				<input
					type="radio"
					class="sr-only"
					name="employer"
					id="job-{i}"
					checked={i === 0}
					aria-controls="role-{i}"
				/>
				<label for="job-{i}">{job.company}</label>
				<article id="role-{i}" aria-label={job.company}>
					<div class="featured-job">
						<span>{job.period}</span>
						<h3>{job.company}</h3>
						<strong>{job.role}</strong>
						<p>{job.summary}</p>
						{#if job.projectId}
							<ProjectLink id={job.projectId} class="case-link"
								>Read the {job.projectId === 'echo' ? 'AskEcho' : job.company} case study</ProjectLink
							>
						{/if}
					</div>
					<div class="visual">
						{#if job.projectId === 'level8'}
							<div class="product">
								<div class="screens">
									<img
										src={asset('/cima/today.webp')}
										loading="lazy"
										alt="Level8 player schedule"
									/>
									<img src={asset('/cima/match.webp')} loading="lazy" alt="Level8 match summary" />
								</div>
							</div>
						{:else if job.projectId === 'echo'}
							<div class="browser-shot">
								<img
									src={echo?.image}
									loading="lazy"
									alt="AskEcho assistant on the McKinney resident portal"
								/>
							</div>
						{:else}
							<img
								class="print"
								src={asset('/cima/chip.webp')}
								alt=""
								width="900"
								height="740"
								loading="lazy"
							/>
						{/if}
					</div>
				</article>
			{/each}
		</fieldset>
	</section>
</div>
