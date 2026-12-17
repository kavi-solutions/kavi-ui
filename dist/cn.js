/**
 * Small dependency-free class joiner. Arrays flatten; object keys are included
 * when truthy. Consumer `className` is appended last so custom utilities can
 * override defaults when stylesheet order allows (or use `!` modifiers).
 */
export function cn(...inputs) {
    const out = [];
    for (const input of inputs) {
        if (!input)
            continue;
        if (typeof input === "string" || typeof input === "number") {
            out.push(String(input));
        }
        else if (Array.isArray(input)) {
            const nested = cn(...input);
            if (nested)
                out.push(nested);
        }
        else if (typeof input === "object") {
            for (const [key, value] of Object.entries(input)) {
                if (value)
                    out.push(key);
            }
        }
    }
    return out.join(" ");
}
