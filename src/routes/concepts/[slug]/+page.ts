import { error } from '@sveltejs/kit';
import { concepts } from '#lib/concept-data/concepts.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
    const concept = concepts.find((item) => item.uniqueId === params.slug);

    if (!concept) {
        error(404, "Concept not found");
    }

    return concept;
}