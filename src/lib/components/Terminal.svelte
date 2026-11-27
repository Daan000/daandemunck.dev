<script lang="ts">
	import { tick } from 'svelte';
	import Prompt from '#lib/components/Prompt.svelte';
	import PromptContext from '#lib/components/PromptContext.svelte';
	import type { HistoryEntry } from '#lib/commands/types.ts';
	import { parseCommand } from '#lib/utils/command-parser.ts';

	let history = $state<HistoryEntry[]>([]);
	let screen = $state<HTMLElement | null>(null);

	async function scrollToBottom() {
		await tick();
		if (screen) screen.scrollTop = screen.scrollHeight;
	}

	function handleSubmit(input_string: string) {
		const result = parseCommand(input_string);
		if (result.type === 'clear') {
			history = [];
			return;
		}
		history.push(result.entry);
		void scrollToBottom();
	}
</script>

<section class="screen" bind:this={screen}>
	{#each history as line, i (i)}
		<div>
			<PromptContext>
				<span class="entry-text">{line.input}</span>
			</PromptContext>
			{#each line.output as output, j (j)}
				<p>{output}</p>
			{/each}
		</div>
	{/each}
	<Prompt onsubmit={handleSubmit} />
</section>

<style>
	.screen {
		height: 100dvh;
		overflow-y: auto;
		padding: 1rem;
		box-sizing: border-box;
	}

	.entry-text,
	p {
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}

	p {
		margin: 0 0 0 1ch;
	}
</style>
