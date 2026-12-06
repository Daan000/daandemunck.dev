export type CommandResult = { type: 'output'; output: string[] } | { type: 'clear' };

export interface Command {
	name: string;
	description: string;
	run: () => CommandResult;
}
