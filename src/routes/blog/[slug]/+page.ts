import { error, redirect } from '@sveltejs/kit';
import { getPost, posts, getAdjacentPosts, getRelatedPosts } from '$lib/blog';

// Each post is prerendered to static HTML for SEO and performance.
export const prerender = true;

// Tell SvelteKit which slugs to crawl when prerendering this dynamic route.
export function entries() {
	return posts.filter((p) => !p.draft).map((p) => ({ slug: p.slug }));
}

export function load({ params }) {
	const target = posts.find((p) => p.slug === params.slug && !p.draft)?.redirectTo;
	if (target && getPost(target)) redirect(308, '/blog/' + target);
	const post = getPost(params.slug);
	if (!post) error(404, `Post "${params.slug}" not found`);
	const { prev, next } = getAdjacentPosts(params.slug);
	return { post, prev, next, related: getRelatedPosts(params.slug) };
}
