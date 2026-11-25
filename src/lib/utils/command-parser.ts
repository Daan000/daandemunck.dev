import type { ParseResult } from '#lib/commands/types.ts';
import { commands, commandMap } from '#lib/commands/index.ts';

export function parseCommand(input: string): ParseResult {
	const name= input.trim().split(/\s+/)[0] ?? '';
	const command = commandMap[name] ?? {
		name,
		description: `Command not found: ${name}`
	};

	let output: string[];

	switch (name) {
		case 'help':
			output = commands.map((item) => `${item.name}: ${item.description}`);
			break;

		case 'clear':
			return { type: 'clear' };

		default:
			output = [command.description];
	}

	return { type: 'entry', entry: { input, output } };
}