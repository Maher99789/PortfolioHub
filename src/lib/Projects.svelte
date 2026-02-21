<script lang="ts">
    import { supabase } from "./storage";
    import { onMount } from "svelte";
    let files: any[] = [];

    async function load() {
        const { data, error } = await supabase.storage
            .from("portfolio")
            .list("projects/image/");
        console.log("Error:", error);
        console.log("Data:", data);
        files = data ?? [];
    }

    onMount(() => {
        load();
    });
</script>

{#if files.length > 0}
    <ul>
        {#each files as f}
            <li>{f.name}</li>
        {/each}
    </ul>
{:else}
    <p>No files found</p>
{/if}
