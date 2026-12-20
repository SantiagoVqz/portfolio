<script lang="ts">
	import { pushState } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';

	let {
		id,
		children,
		class: className
	}: { id: string; children: Snippet; class?: string } = $props();

	// Keep the full case study available on reload, modified clicks and without JS.
	function open(event: MouseEvent & { currentTarget: HTMLAnchorElement }) {
		if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		event.currentTarget.focus({ preventScroll: true });
		pushState(resolve('/work/[id]', { id }), { projectId: id });
	}
</script>

<a
	href={resolve('/work/[id]', { id })}
	class={className}
	onclick={open}
	aria-haspopup="dialog"
	data-sveltekit-preload-data="off">{@render children()}</a
>
