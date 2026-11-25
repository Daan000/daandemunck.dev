import type { Command } from './types';
import clear from './clear';
import about from './about';

export const commands: Command[] = [about, clear];

export const commandMap: Record<string, Command> = Object.fromEntries(
	commands.map((c) => [c.name, c])
);
