<script lang="ts">
	import { tick } from 'svelte';
	import PromptContext from './PromptContext.svelte';

	let input = $state('');
	let inputEl = $state<HTMLTextAreaElement | null>(null);
	let { onsubmit }: { onsubmit: (command: string) => void } = $props();

	function resize(el: HTMLTextAreaElement) {
		el.style.height = 'auto';
		el.style.height = `${el.scrollHeight}px`;
	}

	$effect(() => {
		const el = inputEl;
		if (!el) return;
		el.focus();
		resize(el);
	});

	function handleWindowClick(event: MouseEvent) {
		if (window.getSelection()?.toString()) {
			return;
		}
		if (
			event.target instanceof Element &&
			event.target.closest('textarea, input, button, a, select')
		) {
			return;
		}
		inputEl?.focus();
	}

	function handleInput(event: Event) {
		resize(event.currentTarget as HTMLTextAreaElement);
	}

	async function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			e.preventDefault();
			onsubmit(input);
			input = '';
			await tick();
			if (inputEl) resize(inputEl);
		}
	}
</script>

<svelte:window onclick={handleWindowClick} />

<PromptContext>
	<textarea
		bind:this={inputEl}
		rows="1"
		autocomplete="off"
		autocapitalize="off"
		spellcheck="false"
		bind:value={input}
		oninput={handleInput}
		onkeydown={handleKeydown}></textarea>
</PromptContext>

<style>
	textarea {
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		resize: none;
		overflow: hidden;
		outline: 0;
		caret-color: var(--accent);
	}
</style>
