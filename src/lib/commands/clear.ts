import type { Command } from './types';

const clear: Command = {
	name: 'clear',
	description: 'Clears the terminal.',
	run: () => ({ type: 'clear' })
};
export default clear;
