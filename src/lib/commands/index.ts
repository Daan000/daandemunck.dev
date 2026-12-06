import type { Command } from './types';
import clear from './clear';
import about from './about';
import help from './help';
import welcome from './welcome';

export const commands: Command[] = [about, clear, help, welcome];

export const commandMap: Map<string, Command> = new Map(commands.map((c) => [c.name, c]));
