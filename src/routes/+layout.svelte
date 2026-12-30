<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';
	import { navLinks, personalInfo, projects } from '$lib/constants';
	import DownloadCV from '$lib/components/DownloadCV.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import CaseStudy from '$lib/components/CaseStudy.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const home = $derived(page.route.id === '/');
	const selected = $derived(projects.find((project) => project.id === page.state.projectId));

	function show(dialog: HTMLDialogElement) {
		const origin = document.activeElement;
		dialog.showModal();
		return () => {
			dialog.close();
			// Browser Back can remove the dialog before its native close restores focus.
			if (origin instanceof HTMLAnchorElement && origin.isConnected)
				origin.focus({ preventScroll: true });
		};
	}
	function dismiss() {
		if (page.state.projectId) history.back();
	}
	// Browsers count Escape as keyboard navigation and would show focus rings to mouse users.
	function trackKeyboard(event: KeyboardEvent) {
		if (event.key === 'Tab' || event.key === 'Enter')
			delete document.documentElement.dataset.pointer;
	}
</script>

<svelte:document
	onpointerdown={() => (document.documentElement.dataset.pointer = '')}
	onkeydown={trackKeyboard}
/>

<svelte:head>
	<link rel="icon" href={asset('/favicon.ico')} sizes="48x48" />
	<link rel="icon" href={asset('/favicon.svg')} type="image/svg+xml" sizes="any" />
	<link rel="apple-touch-icon" href={asset('/apple-touch-icon.png')} />
	<link
		rel="preload"
		href={asset('/cima/fonts/instrument-sans.woff2')}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<meta name="theme-color" content="#fbfbfa" />
</svelte:head>
<a href="#main-content" class="skip">Skip to content</a>
<header id="top" class="site-header wrap">
	<a class="brand" href={home ? '#top' : resolve('/')} aria-label="Santiago Vázquez home">
		<svg width="54" height="34" viewBox="0 0 64 40">
			<path
				d="M31 7H14C4 7 4 20 13 20H22C31 20 31 33 21 33H3M28 3L42 34L58 3"
				fill="none"
				stroke="#12151a"
				stroke-width="7"
				stroke-linejoin="round"
			/>
			<circle cx="57" cy="32" r="4.6" fill="#204cf4" />
		</svg>
	</a>
	<nav aria-label="Portfolio">
		{#each navLinks as link (link.href)}
			<a
				href={resolve(link.href)}
				aria-current={page.route.id === link.href
					? 'page'
					: page.route.id?.startsWith(link.href + '/')
						? 'location'
						: undefined}>{link.label}</a
			>
		{/each}
	</nav>
	<Contact />
</header>

{@render children()}
<div class="closing">
	<div class="wrap">
		<section class="contact-area block" id="contact">
			<h2>Get in touch</h2>
			<a class="email" href="mailto:{personalInfo.email}">{personalInfo.email}</a>
			<div class="actions">
				<a href={personalInfo.social.github} rel="external">GitHub</a>
				<a href={personalInfo.social.linkedin} rel="external">LinkedIn</a>
				<DownloadCV />
			</div>
		</section>
		<footer class="site-footer">
			© {new Date().getFullYear()}
			{personalInfo.name} <a href="#top">Back to top</a>
		</footer>
	</div>
</div>
{#if selected}
	<dialog
		class="study-dialog"
		aria-labelledby="case-title"
		{@attach show}
		onclose={dismiss}
		closedby="any"
	>
		<form method="dialog">
			<button aria-label="Close case study">Close <span aria-hidden="true">×</span></button>
		</form>
		<CaseStudy project={selected} />
	</dialog>
{/if}
