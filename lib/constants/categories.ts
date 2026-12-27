export const CATEGORIES = [
    "hindu-gods",
    "buddha-statues",
    "jain-tirthankaras",
    "animal-sculptures",
    "home-garden-decor",
    "custom-marble-sculptures",
] as const;

export type CategoryType = (typeof CATEGORIES)[number];
