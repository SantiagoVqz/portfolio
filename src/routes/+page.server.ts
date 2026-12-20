import { getPost } from '$lib/blog';

export function load() {
	const selections = [
		['ai-hardware-story-splitting', '/cima/servers.webp'],
		['expertise-tax-going-unpaid', '/cima/expertise-tax.webp']
	] as const;
	return {
		writing: selections.flatMap(([slug, image]) => {
			const post = getPost(slug);
			return post ? [{ slug, image, title: post.title, date: post.date }] : [];
		})
	};
}
