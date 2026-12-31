<script lang="ts">
	import { resolve } from '$app/paths';
	import { concepts } from '#lib/concept-data/concepts.ts';
	import ConceptCardItem from '#lib/concept-card.svelte';
</script>

<h1>Concepts</h1>

{#each concepts as concept (concept.uniqueId)}
	<a href="{resolve('/concepts/[slug]', { slug: concept.uniqueId })}">
		<ConceptCardItem {...concept} />
	</a>
{/each}