export interface Command {
	name: string;
	description: string;
}
export interface HistoryEntry {
	input: string;
	output: string[];
}
export type ParseResult =
	| { type: 'entry'; entry: HistoryEntry }
	| { type: 'clear' };