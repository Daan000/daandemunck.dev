import type { Command } from '#lib/types.ts';
import data from '#lib/data/welcome.json';

const welcome: Command = {
	name: 'welcome',
	description: 'Displays a welcome message.',
	run: () => ({ type: 'output', output: [...data.art, ' ', ...data.message] })
};
export default welcome;
