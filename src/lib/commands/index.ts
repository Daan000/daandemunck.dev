import type { Command } from './types';
import clear from './clear';
import about from './about';
import welcome from './welcome';

export const commands: Command[] = [about, clear, welcome];

export const commandMap: Record<string, Command> = Object.fromEntries(
	commands.map((c) => [c.name, c])
);
