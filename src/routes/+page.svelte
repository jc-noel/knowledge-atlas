<script lang="ts">
	// import interface
	import type { ConceptCard } from '#lib/types.ts';
	import ConceptCardItem from '#lib/concept-card.svelte';

	const cards: ConceptCard[] = [
		{
			title: 'Procedural content generation',
			description:
				'Create game content algorithmically, with designer-defined rules and inputs rather than manually specifying every output. Randomness is optional.',
			discipline: 'Generation',
			uniqueId: 'procedural-content-generation'
		},
		{
			title: 'Binary space partitioning (BSP)',
			description:
				'Recursively divide a rectangular region into two smaller regions. The final leaves become districts.',
			discipline: 'Generation',
			uniqueId: 'binary-space-partitioning'
		},
		{
			title: 'Recursion',
			description:
				'A function calls itself on smaller inputs; a base case stops the process. Trace the subdivision of one rectangle.',
			discipline: 'Generation',
			uniqueId: 'recursion'
		},
		{
			title: 'Divide and conquer',
			description:
				'Break one spatial problem into smaller independent problems, then combine their results.',
			discipline: 'Generation',
			uniqueId: 'divide-and-conquer'
		}
	];
</script>

<h1>Concepts</h1>

{#each cards as card (card.uniqueId)}
	<ConceptCardItem {...card} />
{/each}
