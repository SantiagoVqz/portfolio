import { error } from '@sveltejs/kit';
import { projects } from '$lib/constants';
import type { PageLoad } from './$types';

export const prerender = true;
export const entries = () => projects.map(({ id }) => ({ id }));

export const load: PageLoad = ({ params }) => {
	const project = projects.find((p) => p.id === params.id);
	if (!project) error(404, 'Project not found');
	return { project };
};
