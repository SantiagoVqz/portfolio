import { text } from '@sveltejs/kit';
import { getPublishedPosts } from '$lib/blog';
import { personalInfo, projects, siteUrl, meta, professionalProfile } from '$lib/constants';

export const prerender = true;

export function GET() {
	const work = projects
		.filter((p) => p.featured)
		.map((p) => {
			const title = `[${p.title}](${siteUrl}/work/${p.id})`;
			return `- ${title} (${p.subtitle}, ${p.year}) — ${p.description}`;
		});
	const writing = getPublishedPosts().map(
		(post) => `- [${post.title}](${siteUrl}/blog/${post.slug}) — ${post.description}`
	);
	return text(
		`# ${personalInfo.name}

> ${meta.description}

${professionalProfile.headline} ${professionalProfile.bio}

## Portfolio

- [Home](${siteUrl}/) — Selected work and contact information
- [Experience](${siteUrl}/experience) — Level8, CityFront AI, John Deere, and education
- [Projects](${siteUrl}/work) — Case studies including VVF and the wireless pick-to-light system for Coppel
- [CV](${siteUrl}/resume.pdf) — Experience, education, and technical skills (PDF)
- [GitHub](${personalInfo.social.github})
- [LinkedIn](${personalInfo.social.linkedin})

## Selected work

${work.join('\n')}

## Writing

${writing.join('\n')}

## Optional

- [All posts](${siteUrl}/blog)
- [RSS feed](${siteUrl}/blog/rss.xml)
`,
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
	);
}
