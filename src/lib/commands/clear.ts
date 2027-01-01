import type { Command } from '#lib/types.ts';

const clear: Command = {
	name: 'clear',
	description: 'Clears the terminal.',
	run: () => ({ type: 'clear' })
};
export default clear;
