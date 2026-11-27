<script lang="ts">
	import PromptContext from './PromptContext.svelte';

	let { onsubmit }: { onsubmit: (command: string) => void } = $props();

	let input = $state('');
	let inputEl = $state<HTMLTextAreaElement>();

	$effect(() => inputEl?.focus());

	function handleWindowClick(event: MouseEvent) {
		const target = event.target as Element;
		if (window.getSelection()?.toString() || target.closest('textarea, input, button, a, select')) return;
		inputEl?.focus();
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key !== 'Enter') return;
		e.preventDefault();
		onsubmit(input);
		input = '';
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
