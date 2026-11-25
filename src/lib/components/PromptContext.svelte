<script lang="ts">
    import type { Snippet } from 'svelte';

    let { content = '', children }: { content?: string; children?: Snippet } = $props();
</script>

<label for="prompt">daan@svelte:~$</label>
{#if children}
    {@render children()}
{:else}
    <span>{content}</span>
{/if}
<style>
</style>