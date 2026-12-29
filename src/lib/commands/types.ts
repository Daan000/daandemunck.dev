export interface LinkLine {
	label: string;
	href: string;
}

export type OutputLine = string | LinkLine;

export type CommandResult = { type: 'output'; output: OutputLine[] } | { type: 'clear' };

export interface Command {
	name: string;
	description: string;
	run: () => CommandResult;
}
