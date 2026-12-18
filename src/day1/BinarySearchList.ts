import { hasJSDocParameterTags } from "typescript";

function calculateMidpoint(low: number, high: number): number {
    return low + Math.floor((high - low) / 2);
}

export default function bs_list(haystack: number[], needle: number): boolean {
    // [low,high)
    let low = 0;
    let high = haystack.length;
    let midpoint;

    do {
        midpoint = calculateMidpoint(low, high);

        if (needle === haystack[midpoint]) {
            return true;
        } else if (needle < haystack[midpoint]) {
            high = midpoint;
        } else {
            low = midpoint + 1;
        }
    } while (low < high);

    return false;
}
