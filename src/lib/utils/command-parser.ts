import { commands, commandMap } from '#lib/commands/index.ts';
import about from '#lib/data/about.json';
import welcome from '#lib/data/welcome.json';

export interface HistoryEntry {
	input: string;
	output: string[];
}

export type ParseResult = { type: 'entry'; entry: HistoryEntry } | { type: 'clear' };

export function parseCommand(input: string): ParseResult {
	const name = input.trim().split(/\s+/)[0] ?? '';
	if (name === '') return { type: 'entry', entry: { input, output: [] } };

	const command = commandMap.get(name) ?? {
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

		case 'welcome':
			output = [...welcome.art, ' ', ...welcome.message];
			break;

		default:
			output = [command.description];
	}

	return { type: 'entry', entry: { input, output } };
}
