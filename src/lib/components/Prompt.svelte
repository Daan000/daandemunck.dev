<script lang="ts">
    import PromptContext from "./PromptContext.svelte";

    let input = $state('');
    let { onsubmit } : { onsubmit: (command: string) => void } = $props();

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === 'Enter') {
            onsubmit(input); // geef de waarde door aan terminal
            input = ''; // clear het veld
        }
    }
</script>
<div>
    <PromptContext>
        <input
                id="prompt"
                name="prompt"
                type="text"
                autocapitalize="off"
                spellcheck="false"
                bind:value={input}
                onkeydown={handleKeydown}
        />
    </PromptContext>
</div>
<style>

</style>