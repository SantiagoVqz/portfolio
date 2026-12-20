import { getPublishedPosts } from '$lib/blog';
import { siteUrl, projects } from '$lib/constants';

export const prerender = true;

export function GET() {
	// Only canonical pages have entries. Filtered lists share their parent URL.
	const urls = [
		...['/', '/work', '/experience', '/blog'].map(
			(path) => `  <url><loc>${siteUrl}${path}</loc></url>`
		),
		...projects.map(({ id }) => `  <url><loc>${siteUrl}/work/${id}</loc></url>`),
		...getPublishedPosts().map((post) => {
			const loc = `${siteUrl}/blog/${encodeURIComponent(post.slug)}`;
			const lastmod = (post.updated ?? post.date).slice(0, 10);
			return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
		})
	];
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
		{
			headers: {
				'Content-Type': 'application/xml; charset=utf-8',
				'Cache-Control': 'max-age=0, s-maxage=3600'
			}
		}
	);
}
