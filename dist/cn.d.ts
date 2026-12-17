export type ClassValue = string | number | false | null | undefined | ClassValue[] | Record<string, boolean | undefined | null>;
/**
 * Small dependency-free class joiner. Arrays flatten; object keys are included
 * when truthy. Consumer `className` is appended last so custom utilities can
 * override defaults when stylesheet order allows (or use `!` modifiers).
 */
export declare function cn(...inputs: ClassValue[]): string;
