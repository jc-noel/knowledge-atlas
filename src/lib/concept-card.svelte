<script lang="ts">
    import type { ConceptCard } from "./types";

    let { title, description, discipline, uniqueId }: ConceptCard = $props();
</script>

<article>
    <h2>{title}</h2>
    <p>{description}</p>
    <span>{discipline} • {uniqueId}</span>
</article>