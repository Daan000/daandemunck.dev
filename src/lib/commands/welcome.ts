import type { Command } from './types';
import data from '#lib/data/welcome.json';

const welcome: Command = {
	name: 'welcome',
	description: 'Displays a welcome message.',
	run: () => ({ type: 'output', output: [...data.art, ' ', ...data.message] })
};
export default welcome;
