<script lang="ts">
    import Prompt from '#lib/components/Prompt.svelte';
    import PromptContext from "#lib/components/PromptContext.svelte";
    import type { HistoryEntry } from '#lib/commands/types.ts';
    import { parseCommand } from '#lib/utils/command-parser.ts';

    let history = $state<HistoryEntry[]>([]);

    function handleSubmit(input_string: string){
        const result = parseCommand(input_string);
        if (result.type === 'clear') {
            history = [];
            return;
        }
        history.push(result.entry);
    }
</script>
<div>
    {#each history as line, i (i)}
        <PromptContext content={line.input} />
        {#each line.output as output, j (j)}
            <div>{output}</div>
        {/each}
    {/each}
    <Prompt onsubmit={handleSubmit} />
</div>
<style>

</style>