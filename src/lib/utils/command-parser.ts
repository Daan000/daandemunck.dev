import { commandMap } from '#lib/commands/index.ts';
import type { OutputLine } from '#lib/commands/types.ts';

export interface HistoryEntry {
	input: string;
	output: OutputLine[];
}

export type ParseResult = { type: 'entry'; entry: HistoryEntry } | { type: 'clear' };

export function parseCommand(input: string): ParseResult {
	const name = input.trim().split(/\s+/)[0] ?? '';
	if (name === '') return { type: 'entry', entry: { input, output: [] } };

	const command = commandMap.get(name.toLowerCase());
	if (!command) return { type: 'entry', entry: { input, output: [`Command not found: ${name}`] } };

	const result = command.run();
	if (result.type === 'clear') return { type: 'clear' };

	return { type: 'entry', entry: { input, output: result.output } };
}
