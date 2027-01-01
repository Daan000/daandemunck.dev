export interface LinkSegment {
	href: string;
}

export interface CommandSegment {
	command: string;
}

export type Segment = string | LinkSegment | CommandSegment;

export type OutputLine = string | Segment[];

export type CommandResult = { type: 'output'; output: OutputLine[] } | { type: 'clear' };

export interface Command {
	name: string;
	description: string;
	run: () => CommandResult;
}

export interface HistoryEntry {
	input: string;
	output: OutputLine[];
}
