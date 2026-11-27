<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<span class="context">
	<span class="prompt">daan@website:~$</span>
	<span class="content">{@render children()}</span>
</span>

<style>
	.context {
		display: flex;
	}

	.prompt {
		flex: none;
		margin-right: 1ch;
		color: var(--accent);
	}

	.content {
		flex: 1;
		min-width: 0;
	}
</style>
