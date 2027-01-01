import type { Command } from '#lib/types.ts';
import data from '#lib/data/about.json';

const about: Command = {
	name: 'about',
	description: 'Short description about myself.',
	run: () => ({ type: 'output', output: [...data.bio] })
};
export default about;
