<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Prompt from '#lib/components/Prompt.svelte';
	import PromptContext from '#lib/components/PromptContext.svelte';
	import { parseCommand } from '#lib/utils/command-parser.ts';
	import type { HistoryEntry } from '#lib/types.ts';

	const welcomeCommand = 'welcome';

	let history = $state<HistoryEntry[]>([]);
	let commandHistory = $state<string[]>([]);
	let screen = $state<HTMLElement | null>(null);
	let typed = $state('');
	let animating = $state(true);

	async function scrollToBottom() {
		await tick();
		if (screen) screen.scrollTop = screen.scrollHeight;
	}

	function handleSubmit(input_string: string) {
		if (input_string.trim() !== '' && input_string !== commandHistory.at(-1)) {
			commandHistory.push(input_string);
		}
		const result = parseCommand(input_string);
		if (result.type === 'clear') {
			history = [];
			return;
		}
		history.push(result.entry);
		void scrollToBottom();
	}

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			handleSubmit(welcomeCommand);
			animating = false;
			return;
		}

		let cancelled = false;
		const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

		async function animate() {
			for (let i = 1; i <= welcomeCommand.length; i++) {
				await delay(90);
				if (cancelled) return;
				typed = welcomeCommand.slice(0, i);
			}
			await delay(350);
			if (cancelled) return;
			handleSubmit(welcomeCommand);
			animating = false;
		}

		void animate();

		return () => {
			cancelled = true;
		};
	});
</script>

<section class="screen" bind:this={screen}>
	{#each history as line, i (i)}
		<div>
			<PromptContext>
				<span class="entry-text">{line.input}</span>
			</PromptContext>
			{#each line.output as output, j (j)}
				<p>
					{#each typeof output === 'string' ? [output] : output as segment, k (k)}
						{#if typeof segment === 'string'}
							{segment}
						{:else if 'command' in segment}
							<button onclick={() => handleSubmit(segment.command)}>
								{segment.command}
							</button>
						{:else}
							<a href={segment.href} target="_blank" rel="external noopener noreferrer">
								{segment.href}
							</a>
						{/if}
					{/each}
				</p>
			{/each}
		</div>
	{/each}
	{#if animating}
		<PromptContext>
			<span class="entry-text">{typed}<span class="cursor">▋</span></span>
		</PromptContext>
	{:else}
		<Prompt onsubmit={handleSubmit} {commandHistory} />
	{/if}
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

	a,
	button {
		color: var(--accent);
	}

	button {
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}

	.cursor {
		color: var(--accent);
		animation: blink 1s step-end infinite;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
</style>
