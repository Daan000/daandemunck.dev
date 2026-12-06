import type { Command } from './types';
import data from '#lib/data/about.json';

const about: Command = {
	name: 'about',
	description: 'Short description about myself.',
	run: () => ({ type: 'output', output: [...data.bio] })
};
export default about;
