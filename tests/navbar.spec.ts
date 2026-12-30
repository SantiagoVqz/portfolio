import { test, expect } from '@playwright/test';

const base = process.env.PORTFOLIO_TEST_URL ?? 'http://localhost:5173';
test.use({ reducedMotion: 'reduce' });

for (const width of [390, 1440]) {
	test(`portfolio navigation and employer controls at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 844 });
		await page.goto(base);
		await expect(page.locator('.pair a')).toHaveCount(2);
		for (const [name, path, title] of [
			['Writing', '/blog', 'Blog'],
			['Work', '/work', 'Work'],
			['Experience', '/experience', 'Experience']
		]) {
			const link = page
				.getByRole('navigation', { name: 'Portfolio' })
				.getByRole('link', { name, exact: true });
			await link.click();
			await expect(page).toHaveURL(base + path);
			await expect(page.locator('h1')).toHaveText(title);
			await expect(link).toHaveAttribute('aria-current', 'page');
			expect(await page.evaluate(() => window.scrollY)).toBe(0);
			expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		}
		await expect(page.locator('main article')).toHaveCount(3);
		await page.getByRole('link', { name: /Read the Level8/ }).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page).toHaveURL(base + '/experience');
		const contact = page.getByRole('link', { name: 'Contact', exact: true });
		const appearance = () =>
			contact.evaluate((el) => {
				const { color, backgroundColor, borderColor, textDecorationLine } = getComputedStyle(el);
				return { color, backgroundColor, borderColor, textDecorationLine };
			});
		const initial = await appearance();
		await contact.click();
		const card = page.getByRole('dialog', { name: 'Let’s talk.' });
		await expect(card).toBeVisible();
		await expect(card.getByRole('button', { name: 'Close contact card' })).toHaveCSS(
			'outline-style',
			'none'
		);
		await expect(card.getByRole('link', { name: 'Connect on LinkedIn' })).toHaveAttribute(
			'href',
			/linkedin.com/
		);
		await expect(card.getByRole('link', { name: /@gmail/ })).toHaveAttribute('href', /^mailto:/);
		await page.keyboard.press('Escape');
		await expect(contact).toBeFocused();
		await expect(contact).toHaveCSS('outline-style', 'none');
		expect(await appearance()).toEqual(initial);
		await expect(page).toHaveURL(base + '/experience');
		await page.getByText('Back to top').click();
		await expect(page.locator('#top')).toBeInViewport();
		await page.getByRole('link', { name: 'Santiago Vázquez home' }).click();
		await page.locator('label[for="job-1"]').click();
		await expect(page.locator('#experience article:visible h3')).toHaveText('CityFront AI');
		await page.keyboard.press('ArrowRight');
		await expect(page.locator('#experience article:visible h3')).toHaveText('John Deere');
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
	});
}

test('case studies support focus return, history and direct links', async ({ page }) => {
	await page.goto(base, { waitUntil: 'networkidle' });
	const project = page.locator('.pair a').first();
	await project.press('Enter');
	await expect(page.getByRole('dialog')).toContainText('Google Play');
	await expect(page).toHaveURL(base + '/work/level8');
	await page.keyboard.press('Escape');
	await expect(project).toBeFocused();
	await expect(page).toHaveURL(base + '/');
	await page.goForward();
	await expect(page.getByRole('dialog')).toBeVisible();
	await page.goBack();
	await expect(project).toBeFocused();
	await page.goForward();
	await expect(page.getByRole('dialog')).toBeVisible();
	await page.reload();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Level8');
	await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('archive, category filters and selected writing retain their links', async ({ page }) => {
	await page.goto(base, { waitUntil: 'networkidle' });
	await page.getByText('All projects', { exact: false }).click();
	await page.getByText('Browse by category').click();
	await page.getByRole('link', { name: 'Startups' }).click();
	await expect(page.locator('.project-row')).toHaveCount(2);
	await page.locator('.project-row').filter({ hasText: 'Knot' }).click();
	await expect(page.getByRole('link', { name: /Visit Knot/ })).toHaveAttribute(
		'href',
		'https://knot.tonta.mx/en/'
	);
	await page.getByRole('button', { name: 'Close case study' }).click();
	await expect(page).toHaveURL(base + '/work?category=startup');
	await page.getByRole('link', { name: 'Santiago Vázquez home' }).click();
	await page.locator('.essays a').first().click();
	await expect(page.locator('.post-body')).toBeVisible();
});

test('case studies and the employer switcher still work without JavaScript', async ({
	browser
}) => {
	const page = await browser.newPage({ javaScriptEnabled: false });
	try {
		await page.goto(base);
		await page.locator('label[for="job-2"]').click();
		await expect(page.locator('#experience article:visible')).toContainText('John Deere');
		await page.locator('.allwork').click();
		await page.locator('.project-row').first().click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('AskEcho');
	} finally {
		await page.close();
	}
});

test('motion is available and respects the system preference', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto(base);
	await expect(page.locator('.mountain')).toHaveCSS('animation-name', 'print-mountain');
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(page.locator('.mountain')).toHaveCSS('animation-name', 'none');
});

test('writing links stay in place on hover, including related reading', async ({ page }) => {
	await page.goto(base + '/blog', { waitUntil: 'networkidle' });
	for (const selector of ['.post-link', '.related-link']) {
		const link = page.locator(selector).first();
		await link.scrollIntoViewIfNeeded();
		const heading = link.locator('.post-title, .related-title');
		const before = await heading.boundingBox();
		await link.hover();
		await expect(heading).toHaveCSS('color', 'rgb(28, 75, 235)');
		expect(await heading.boundingBox()).toEqual(before);
		await link.click();
		await expect(page).toHaveURL(/\/blog\/[^/]+$/);
		await expect(page.locator('.post-body')).toBeVisible();
	}
});

test('writing pagination and topic filters', async ({ page }) => {
	await page.goto(base + '/blog', { waitUntil: 'networkidle' });
	await page.getByRole('link', { name: /Next →/ }).click();
	await expect(page).toHaveURL(base + '/blog?page=2');
	await page.locator('.tag-filter').getByText('AI', { exact: true }).click();
	await expect(page).toHaveURL(base + '/blog?tag=AI');
	await page.locator('.tag-filter').getByText('All', { exact: true }).click();
	await expect(page).toHaveURL(base + '/blog');
	await expect(page.locator('.post-link')).toHaveCount(6);
});

test('section entrances and contact respect motion preferences', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto(base, { waitUntil: 'networkidle' });
	for (const name of ['Experience', 'Work', 'Writing']) {
		await page.getByRole('navigation', { name: 'Portfolio' }).getByRole('link', { name }).click();
		await expect(page.locator('main header').first()).toHaveCSS('animation-name', 'page-in');
	}
	await page.locator('.contact').click();
	const card = page.getByRole('dialog');
	await expect(card).toHaveCSS('animation-name', /arrive$/);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(card).toHaveCSS('animation-name', 'none');
	await card.getByRole('button', { name: 'Close contact card' }).click();
	await expect(card).toBeHidden();
});

test('focus rings follow the keyboard, not Escape after a click', async ({ page }) => {
	await page.goto(base, { waitUntil: 'networkidle' });
	const row = page.locator('a[href="/work/knot"]').first();
	const close = page.getByRole('button', { name: 'Close case study' });

	await row.click();
	await expect(close).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(row).toBeFocused();
	await expect(row).toHaveCSS('outline-style', 'none');
	await row.click();
	await expect(close).toBeFocused();
	await expect(close).toHaveCSS('outline-style', 'none');

	await page.keyboard.press('Tab');
	await page.keyboard.press('Shift+Tab');
	await expect(close).toBeFocused();
	await expect(close).toHaveCSS('outline-style', 'solid');
	await page.keyboard.press('Enter');
	await expect(row).toBeFocused();
	await expect(row).toHaveCSS('outline-style', 'solid');
});
