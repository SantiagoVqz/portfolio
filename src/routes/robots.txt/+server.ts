import { text } from '@sveltejs/kit';
import { siteUrl } from '$lib/constants';

export const prerender = true;

export function GET() {
	return text(`User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
}
