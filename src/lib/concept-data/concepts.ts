import type { Component } from 'svelte';
import type { ConceptMetadata } from '#lib/types.ts';

const metadataByPath = import.meta.glob<ConceptMetadata>('./*.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

const contentByPath = import.meta.glob<{ default: Component }>('./*.svx');

export const concepts = Object.values(metadataByPath);

export async function loadConcept(uniqueId: string) {
	const entry = Object.entries(metadataByPath).find(
		([, metadata]) => metadata.uniqueId === uniqueId
	);

	if (!entry) {
		return undefined;
	}

	const [path, metadata] = entry;
	const loadContent = contentByPath[path];

	if (!loadContent) {
		throw new Error(`Missing content for concept: ${uniqueId}`);
	}

	const { default: Content } = await loadContent();

	return { metadata, Content };
}