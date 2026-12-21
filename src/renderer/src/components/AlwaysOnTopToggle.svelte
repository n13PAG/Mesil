<script lang="ts">
    import { onMount } from 'svelte';

    let alwaysOnTop = false;

    onMount(async () => {
        alwaysOnTop = await window.api.getAlwaysOnTop();
    });

    async function toggleAlwaysOnTop(): Promise<void> {
        alwaysOnTop = await window.api.setAlwaysOnTop(!alwaysOnTop);
    }
</script>

<button on:click={toggleAlwaysOnTop} aria-pressed={alwaysOnTop}>
    {alwaysOnTop ? 'Unpin' : 'Pin on top'}
</button>
