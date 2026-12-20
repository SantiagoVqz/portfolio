<script lang="ts">
	import { personalInfo } from '$lib/constants';
	import DownloadCV from './DownloadCV.svelte';

	let dialog: HTMLDialogElement;
	let returning = $state(false);
	let feedback = $state('');

	function open(event: MouseEvent & { currentTarget: HTMLAnchorElement }) {
		if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		event.currentTarget.focus({ preventScroll: true });
		feedback = '';
		dialog.showModal();
		// The next focus is restored by the dialog, not a new Tab stop.
		returning = true;
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(personalInfo.email);
			feedback = 'Email copied';
		} catch {
			feedback = 'Select the address to copy it';
		}
	}
</script>

<a
	class="contact"
	class:returning
	onblur={() => (returning = false)}
	href="#contact"
	aria-haspopup="dialog"
	onclick={open}>Contact</a
>
<dialog
	{@attach (node) => {
		dialog = node;
	}}
	aria-labelledby="contact-title"
	closedby="any"
>
	<div class="card">
		<form method="dialog">
			<button aria-label="Close contact card">
				<svg
					aria-hidden="true"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="2"
					fill="none"><path d="m5 5 14 14M19 5 5 19" /></svg
				>
			</button>
		</form>
		<h2 id="contact-title">Let’s talk.</h2>
		<p>Have a project in mind or a question about my work? I’d love to hear from you.</p>
		<div class="address">
			<a href="mailto:{personalInfo.email}">{personalInfo.email}</a>
			<button onclick={copyEmail} aria-label="Copy email address" title="Copy email address">
				<svg
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.7"
					aria-hidden="true"
				>
					{#if feedback === 'Email copied'}<path d="m4 12 5 5L20 6" />{:else}<rect
							x="8"
							y="8"
							width="13"
							height="13"
							rx="3"
						/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />{/if}
				</svg></button
			>
		</div>
		<div role="status">{feedback}</div>
		<div class="links">
			<a href={personalInfo.social.linkedin} target="_blank" rel="external noopener noreferrer"
				>Connect on LinkedIn <span aria-hidden="true">↗</span></a
			>
			<a href={personalInfo.social.github} target="_blank" rel="external noopener noreferrer"
				>Explore my GitHub <span aria-hidden="true">↗</span></a
			>
			<DownloadCV />
		</div>
	</div>
</dialog>

<style>
	dialog {
		margin: auto;
		max-width: none;
		width: min(92vw, 42rem);
		max-height: 90svh;
		border: 0;
		border-radius: 1.25rem;
		overscroll-behavior: contain;
		background: var(--blue);
		color: white;
		font: 500 1rem/1.55 var(--body);
	}
	dialog::backdrop {
		background: #06132799;
		backdrop-filter: blur(5px);
	}
	.card {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		padding: clamp(1.25rem, 5vw, 3.15rem);
	}
	.card::before {
		content: '';
		position: absolute;
		inset: 0 -24% 0 36%;
		pointer-events: none;
		z-index: -1;
		background: url('/cima/monterrey.webp') center/cover no-repeat;
		filter: grayscale(1) invert(1);
		mix-blend-mode: screen;
		opacity: 0.38;
		mask-image: linear-gradient(90deg, transparent, black 65%);
	}
	form {
		position: absolute;
		top: 1rem;
		right: 1rem;
	}
	button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		flex: none;
	}
	.card form button:focus-visible {
		outline: none;
		background: #0b257e;
	}
	@media (forced-colors: active) {
		.card form button:focus-visible {
			outline: 2px solid Highlight;
		}
	}
	button:hover {
		background: #ffffff25;
		color: white;
	}
	.card :global(:focus-visible) {
		outline-color: white;
	}
	h2 {
		font: 620 clamp(2.6rem, 7vw, 4.3rem)/1 var(--font-headline);
		letter-spacing: -0.055em;
	}
	p {
		margin-top: 1rem;
		max-width: 35ch;
		text-wrap: pretty;
	}
	.address {
		display: flex;
		align-items: center;
		margin-top: 1.6rem;
		gap: 0.3rem;
	}
	.address a {
		font: 560 clamp(1rem, 5.6vw, 2.38rem)/1.2 var(--font-headline);
		letter-spacing: -0.045em;
		overflow-wrap: anywhere;
		user-select: all;
	}
	.card :global(a:hover) {
		color: white;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	[role='status'] {
		font-size: 0.86rem;
		min-height: 1.65rem;
	}
	.links {
		border-top: 1px solid #ffffff64;
		padding-top: 1rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 1.5rem;
		font-size: 0.93rem;
		font-weight: 640;
	}
	.links :global(a) {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 44px;
	}
	@media (max-width: 550px) {
		.links {
			flex-direction: column;
			align-items: flex-start;
		}
		.card::before {
			inset: 20% -35% 0 20%;
		}
		p {
			margin-top: 1.4rem;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		dialog[open] {
			animation: arrive 0.42s var(--ease-smooth);
		}
		dialog[open]::backdrop {
			animation: dim 0.25s ease;
		}
		dialog[open] .links {
			animation: arrive 0.45s 0.1s backwards var(--ease-smooth);
		}
		dialog[open] .card::before {
			animation: mountains 0.9s var(--ease-smooth);
		}
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(16px) scale(0.985);
		}
	}
	@keyframes dim {
		from {
			opacity: 0;
		}
	}
	@keyframes mountains {
		from {
			opacity: 0;
			transform: translateX(8%);
		}
	}
</style>
