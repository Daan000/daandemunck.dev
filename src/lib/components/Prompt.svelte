<script lang="ts">
	import PromptContext from './PromptContext.svelte';

	let {
		onsubmit,
		commandHistory
	}: { onsubmit: (command: string) => void; commandHistory: string[] } = $props();

	let input = $state('');
	let historyOffset = 0;
	let draft = '';
	let inputEl = $state<HTMLTextAreaElement>();

	$effect(() => inputEl?.focus());

	function handleWindowClick(event: MouseEvent) {
		const target = event.target as Element;
		if (window.getSelection()?.toString() || target.closest('textarea, input, button, a, select'))
			return;
		inputEl?.focus();
	}

	function navigateHistory(step: 1 | -1) {
		const next = historyOffset + step;
		if (next < 0 || next > commandHistory.length) return;
		if (historyOffset === 0) draft = input;
		historyOffset = next;
		input = next === 0 ? draft : commandHistory[commandHistory.length - next];
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
			if (e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
			e.preventDefault();
			navigateHistory(e.key === 'ArrowUp' ? 1 : -1);
			return;
		}
		if (e.key !== 'Enter') return;
		e.preventDefault();
		onsubmit(input);
		input = '';
		historyOffset = 0;
		draft = '';
	}
</script>

<svelte:window onclick={handleWindowClick} />

<PromptContext>
	<textarea
		bind:this={inputEl}
		bind:value={input}
		onkeydown={handleKeydown}
		rows="1"
		autocomplete="off"
		autocapitalize="off"
		autocorrect="off"
		spellcheck="false"></textarea>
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
		outline: 0;
		field-sizing: content;
		caret-color: var(--accent);
	}
</style>
