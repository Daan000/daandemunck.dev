import type { Command } from './types';
import data from '#lib/data/socials.json';

const socials: Command = {
	name: 'socials',
	description: 'Links to my social media profiles.',
	run: () => ({
		type: 'output',
		output: [data.description, ...data.links.map(({ label, href }) => [`${label}: `, { href }])]
	})
};
export default socials;
