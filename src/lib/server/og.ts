/**
 * Server-only Open Graph image generation.
 *
 * Renders a 1200×630 social share card per blog post with Satori (HTML/CSS →
 * SVG) and rasterises it to PNG with resvg. Fonts and the mountain print are
 * loaded through SvelteKit's `read()` so they're included in the build and
 * resolved correctly during prerendering.
 */
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { read } from '$app/server';
// Satori can't read woff2 or variable fonts, so these are fixed-weight copies of the site fonts.
import instrumentSansUrl from './fonts/InstrumentSans-610.ttf?url';
import manropeUrl from './fonts/Manrope-600.ttf?url';
import mountainUrl from './monterrey.png?url';

// Design tokens, mirrored from layout.css so the card matches the site.
const BG = '#fbfbfa';
const INK = '#12151a';
const MUTED = '#48505e';

const WIDTH = 1200;
const HEIGHT = 630;

const LOGO = `data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" width="104" height="55" viewBox="0 3 64 34"><path d="M31 7H14C4 7 4 20 13 20H22C31 20 31 33 21 33H3M28 3L42 34L58 3" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="57" cy="32" r="4.6" fill="#204cf4"/></svg>`
)}`;

type SatoriNode = {
	type: string;
	props: Record<string, unknown> & { children?: SatoriNode | SatoriNode[] | string };
};

const el = (
	style: Record<string, unknown>,
	children: SatoriNode | SatoriNode[] | string
): SatoriNode => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

const img = (
	src: string,
	width: number,
	height: number,
	style: Record<string, unknown> = {}
): SatoriNode => ({ type: 'img', props: { src, width, height, style } });

function wrap(text: string, maxChars: number): string[] {
	const lines: string[] = [];
	for (const word of text.split(/\s+/)) {
		const last = lines.at(-1);
		if (last && last.length + 1 + word.length <= maxChars) lines[lines.length - 1] += ` ${word}`;
		else lines.push(word);
	}
	return lines;
}

function balancedLines(text: string, maxChars: number): string[] {
	const { length } = wrap(text, maxChars);
	while (maxChars > 1 && wrap(text, maxChars - 1).length === length) maxChars--;
	return wrap(text, maxChars);
}

let assetsPromise: ReturnType<typeof loadAssets> | null = null;

async function loadAssets() {
	const [instrumentSans, manrope, mountain] = await Promise.all(
		[instrumentSansUrl, manropeUrl, mountainUrl].map((url) => read(url).arrayBuffer())
	);
	return {
		fonts: [
			{ name: 'Instrument Sans', data: instrumentSans, weight: 600 as const },
			{ name: 'Manrope', data: manrope, weight: 600 as const }
		],
		mountain: `data:image/png;base64,${Buffer.from(mountain).toString('base64')}`
	};
}

export interface OgOptions {
	title: string;
	date: string;
	readingTime: number;
}

export async function renderOgImage({ title, date, readingTime }: OgOptions): Promise<Buffer> {
	assetsPromise ??= loadAssets();
	const { fonts, mountain } = await assetsPromise;

	const long = title.length > 40;
	// Satori ignores kerning when spacing words, so each line is one unbroken run.
	const titleLines = balancedLines(title, long ? 28 : 23).map((line) =>
		el({}, line.replaceAll(' ', '\u00a0'))
	);

	const dateLabel = new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(date));

	const tree = el(
		{
			width: '100%',
			height: '100%',
			flexDirection: 'column',
			justifyContent: 'space-between',
			background: BG,
			padding: '64px 72px',
			fontFamily: 'Manrope',
			fontSize: '30px',
			color: MUTED
		},
		[
			img(mountain, 680, 408, { position: 'absolute', right: -40, bottom: -90 }),
			el({ flexDirection: 'column' }, [
				el({ alignItems: 'center', justifyContent: 'space-between' }, [
					img(LOGO, 104, 55),
					el({}, 'Writing')
				]),
				el(
					{
						flexDirection: 'column',
						marginTop: '52px',
						fontFamily: 'Instrument Sans',
						fontSize: long ? '78px' : '94px',
						lineHeight: 1,
						letterSpacing: '-0.035em',
						color: INK
					},
					titleLines
				)
			]),
			el({}, `${dateLabel} · ${readingTime} min read`)
		]
	);

	const svg = await satori(tree as Parameters<typeof satori>[0], {
		width: WIDTH,
		height: HEIGHT,
		fonts
	});

	const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } });
	return resvg.render().asPng();
}
