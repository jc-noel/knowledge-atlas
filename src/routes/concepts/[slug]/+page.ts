import { error } from '@sveltejs/kit';
import { loadConcept } from '#lib/concept-data/concepts.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
    const concept = await loadConcept(params.slug);

    if (!concept) {
        error(404, "Concept not found");
    }

    return concept;
}