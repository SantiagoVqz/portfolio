const { roles: jobs } = window.prototypeContent;
const expand = document.querySelector('.allwork');
const more = document.querySelector('#other');
expand.addEventListener('click', () => {
	more.hidden = !more.hidden;
	expand.setAttribute('aria-expanded', String(!more.hidden));
	expand.innerHTML = more.hidden ? 'All projects <span>+</span>' : 'Hide projects <span>−</span>';
	if (!more.hidden) {
		more.querySelector('button').focus({ preventScroll: true });
		more.scrollIntoView({ block: 'nearest' });
	}
});
const works = document.querySelector('#roles');
const art = ['ball', 'city', 'chip'];
const engraving = (i) =>
	`<img class="print" src="../shared/print/${art[i]}.webp" alt="" width="900" height="740">`;
const link = (r) =>
	r.project
		? `<button class="case-link" data-project="${r.project}">Read the ${r.company} case study</button>`
		: '';
const screen = `<div class="product"><div class="screens"><img src="../shared/print/today.webp" alt="Level8 player schedule"><img src="../shared/print/match.webp" alt="Level8 match summary"></div></div>`;
const description = (r) => `<strong>${r.title}</strong><p>${r.text}</p>${link(r)}`;
const tabbar = document.querySelector('.feature-switch');
const illustration = document.querySelector('#ink');
if (illustration) {
	works.innerHTML = jobs
		.map(
			(role, i) => `<article>
 <h3><button aria-controls="role-${i}" aria-expanded="${!i}" aria-disabled="${!i}">${role.company}<span>${role.dates}</span><i aria-hidden="true"></i></button></h3>
 <div id="role-${i}" ${i === 0 ? '' : 'hidden'}>${description(role)}</div></article>`
		)
		.join('');
	const controls = works.querySelectorAll('h3 button');
	controls.forEach(
		(button, index) =>
			(button.onclick = () => {
				controls.forEach((control, i) => {
					control.setAttribute('aria-expanded', String(index === i));
					control.setAttribute('aria-disabled', String(index === i));
					document.getElementById('role-' + i).hidden = index !== i;
				});
				illustration.innerHTML = engraving(index);
			})
	);
} else if (tabbar) {
	const images = [
		screen,
		'<div class="browser-shot"><img src="../../../src/lib/assets/projects/askEcho/Screenshot%202026-04-06%20at%2021.34.06.png" alt="AskEcho assistant on a city services website"></div>',
		engraving(2)
	];
	tabbar.innerHTML = jobs
		.map((r, i) => `<button aria-pressed="${i === 0}">${r.company}</button>`)
		.join('');
	const show = (index) => {
		const r = jobs[index];
		Array.from(tabbar.children).forEach((b, i) =>
			b.setAttribute('aria-pressed', String(index === i))
		);
		works.innerHTML = `<article><div class="featured-job"><span>${r.dates}</span><h3>${r.company}</h3>${description(r)}</div><div class="visual">${images[index]}</div></article>`;
	};
	works.setAttribute('aria-live', 'polite');
	Array.from(tabbar.children).forEach((button, i) => (button.onclick = () => show(i)));
	show(0);
} else {
	works.innerHTML = jobs
		.map(
			(r, i) =>
				`<article>${engraving(i)}<div class="credit"><h3>${r.company}</h3><strong>${r.title}</strong><span>${r.dates}</span></div><div><p>${r.text}</p>${link(r)}</div></article>`
		)
		.join('');
}
