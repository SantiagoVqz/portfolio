// Frozen content for the first design study. All views work directly from disk.
const { projects, roles, skills } = window.prototypeContent;
const cover = (p) =>
	`<div class="cover" aria-hidden="true"><img class="photo" src="${p.cover}" alt="">${p.id === 'level8' ? '<img class="wordmark" src="assets/level8.svg" alt="">' : '<span>Knot</span>'}</div>`;
document.querySelector('#archive').innerHTML = projects
	.filter((p) => p.cover)
	.map(
		(p) =>
			`<a class="feature" href="#work/${p.id}">${cover(p)}<h3>${p.title} ↗</h3><p>${p.summary}</p></a>`
	)
	.join('');
document.querySelector('#roles').innerHTML = roles
	.map(
		(r) =>
			`<article><div class="job"><h3>${r.project ? `<a href="#work/${r.project}">${r.company} ↗</a>` : r.company}</h3><span class="label">${r.dates}</span></div><strong>${r.title}</strong><p>${r.text}</p></article>`
	)
	.join('');
document.querySelector('dl').innerHTML = skills
	.map(([g, s]) => `<dt>${g}</dt><dd>${s}</dd>`)
	.join('');
const home = document.querySelector('#home'),
	work = document.querySelector('#work');
function render() {
	const [view, key] = location.hash.slice(1).split('/');
	if (view === 'contact' || view === 'top') return;
	home.hidden = view === 'work';
	work.hidden = !home.hidden;
	if (!work.hidden) {
		const p = projects.find((p) => p.id === key);
		if (p) {
			const next = projects[(projects.indexOf(p) + 1) % projects.length];
			work.innerHTML = `<div class="detail"><a href="#work">← All work</a><div class="label">${p.role}</div><h1>${p.title}</h1><p>${p.summary}</p><div class="links">${(p.links || []).map(([text, url], i) => `<a class="${i ? 'inline-link' : 'action'}" href="${url}">${text} ↗</a>`).join('')}</div>${p.cover ? cover(p) : ''}<div class="label">${p.stack.join(' · ')}</div>${p.sections.map(([h, s]) => `<h2>${h}</h2><p>${s}</p>`).join('')}<a class="inline-link" href="#work/${next.id}">Next project · ${next.title} →</a></div>`;
		} else {
			const filters = [
				['all', 'All work'],
				['client', 'Companies'],
				['startup', 'Startups'],
				['personal', 'Personal']
			];
			work.innerHTML = `<h1>Work</h1><div class="links">${filters.map(([f, l]) => `<a href="#work/${f}" aria-current="${(key || 'all') === f}">${l}</a>`).join('')}</div>${projects
				.filter((p) => !key || key === 'all' || p.category === key)
				.map(
					(p) => `<a class="post" href="#work/${p.id}"><h3>${p.title}</h3><p>${p.summary}</p>→</a>`
				)
				.join('')}`;
		}
	}
	if (['experience', 'selected', 'writing'].includes(view))
		document.getElementById(view).scrollIntoView();
	else window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', render);
render();
