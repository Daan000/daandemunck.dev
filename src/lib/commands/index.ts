import type { Command } from '#lib/types.ts';
import clear from './clear';
import about from './about';
import socials from './socials';
import welcome from './welcome';

// Defined here rather than in its own file because it needs the full command list.
const help: Command = {
	name: 'help',
	description: 'Lists the available commands.',
	run: () => ({
		type: 'output',
		output: [
			'Available commands:',
			...commands.map((c) => [{ command: c.name }, `: ${c.description}`])
		]
	})
};

export const commands: Command[] = [about, clear, help, socials, welcome];

export const commandMap: Map<string, Command> = new Map(commands.map((c) => [c.name, c]));
