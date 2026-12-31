export interface ConceptCard {
    title: string;
    description: string;
    discipline: string;
    uniqueId: string;
}

export interface ConceptMetadata extends ConceptCard {
    aliases: string[];
    prerequisites: string[];
    related: string[];
    coverage: string;
}