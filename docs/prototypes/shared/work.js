const { projects, roles, skills } = window.prototypeContent;
const dialog = document.querySelector('dialog');
const project = (id) => projects.find((p) => p.id === id);
const types = [
	'Football performance',
	'Wedding planning',
	'Municipal AI',
	'Production & inventory',
	'Warehouse hardware',
	'Reading tool',
	'Software studio'
];

for (const list of document.querySelectorAll('[data-list]')) {
	const entries =
		list.dataset.list === 'all' ? projects : list.dataset.list.split(',').map(project);
	list.innerHTML = entries
		.map(
			(p) => `<button class="row" data-project="${p.id}">
 ${list.closest('#other') || list.dataset.list === 'all' ? '' : p.cover ? `<img src="../01-monterrey/${p.cover}" alt="">` : '<span class="city">AI</span>'}
 <strong>${p.title}</strong><span>${types[projects.indexOf(p)]}</span>
 <span class="more" aria-hidden="true">+</span></button>`
		)
		.join('');
}
const historyList = document.querySelector('.split #roles');
if (historyList)
	historyList.innerHTML = roles
		.map(
			(r) => `<article>
<div class="job"><h3>${r.company}</h3><span>${r.dates}</span></div>
<strong>${r.title}</strong><p>${r.text}</p></article>`
		)
		.join('');
const skillList = document.querySelector('dl');
if (skillList)
	skillList.innerHTML = skills.map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`).join('');

document.addEventListener('click', (event) => {
	const trigger = event.target.closest('[data-project]');
	if (!trigger) return;
	const p = project(trigger.dataset.project);
	const links = (p.links || [])
		.map(
			([label, url]) =>
				`<a class="text-link" href="${url}" target="_blank" rel="noopener">${label}</a>`
		)
		.join('');
	dialog.querySelector('article').innerHTML = `<h2 id="case-title">${p.title}</h2>
 <p>${p.role}</p><p class="summary">${p.summary}</p>
 ${p.cover ? `<img src="../01-monterrey/${p.cover}" alt="">` : ''}
 <p>${p.stack.join(' · ')}</p>
 ${p.sections.map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join('')}
 <div class="actions">${links}</div>`;
	trigger.focus({ preventScroll: true });
	dialog.showModal();
	dialog.scrollTop = 0;
});
dialog.addEventListener('click', (event) => {
	if (event.target !== dialog) return;
	const { top, bottom, left, right } = dialog.getBoundingClientRect();
	if (
		event.clientX < left ||
		event.clientX > right ||
		event.clientY < top ||
		event.clientY > bottom
	)
		dialog.close();
});

const selection = document.querySelector('#selection');
if (selection) {
	const intro = selection.innerHTML;
	const prints = document.querySelectorAll('[data-print]');
	for (const button of prints)
		button.addEventListener('click', () => {
			const id = button.dataset.print;
			for (const print of prints) print.setAttribute('aria-pressed', String(print === button));
			if (id === 'home') {
				selection.innerHTML = intro;
				return;
			}
			const p = project(id);
			selection.innerHTML = `<p><strong>${p.title}.</strong> ${p.summary}</p><div class="actions"><button class="ts-button" data-project="${id}">Read case study</button><button class="reset">About me</button></div>`;
			selection.querySelector('.reset').onclick = () => {
				prints[1].click();
				prints[1].focus({ preventScroll: true });
			};
		});
}
