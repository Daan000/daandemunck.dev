import type { ParseResult } from '#lib/commands/types.ts';
import { commands, commandMap } from '#lib/commands/index.ts';
import about from '#lib/data/about.json';

export function parseCommand(input: string): ParseResult {
	const name = input.trim().split(/\s+/)[0] ?? '';
	const command = commandMap[name] ?? {
		name,
		description: `Command not found: ${name}`
	};

	let output: string[];

	switch (name) {
		case 'help':
			output = ['Available commands:'];
			output = output.concat(commands.map((item) => `${item.name}: ${item.description}`));
			break;

		case 'clear':
			return { type: 'clear' };

		case 'about':
			output = about.bio;
			break;

		default:
			output = [command.description];
	}

	return { type: 'entry', entry: { input, output } };
}
