import { commandMap } from '#lib/commands/index.ts';
import type { HistoryEntry } from '#lib/types.ts';

export type ParseResult = { type: 'entry'; entry: HistoryEntry } | { type: 'clear' };

export function parseCommand(input: string): ParseResult {
	const name = input.trim().split(/\s+/)[0] ?? '';
	if (name === '') return { type: 'entry', entry: { input, output: [] } };

	const command = commandMap.get(name.toLowerCase());
	if (!command) {
		return {
			type: 'entry',
			entry: {
				input,
				output: [
					[
						`Command not found: ${name}. Type '`,
						{ command: 'help' },
						"' to see what you can do here."
					]
				]
			}
		};
	}

	const result = command.run();
	if (result.type === 'clear') return { type: 'clear' };

	return { type: 'entry', entry: { input, output: result.output } };
}
