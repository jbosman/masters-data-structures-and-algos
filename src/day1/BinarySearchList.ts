function calculateMidpoint(low: number, high: number): number {
    return low + Math.floor((high - low) / 2);
}

export default function bs_list(haystack: number[], needle: number): boolean {
    // [low, high)
    let low = 0;
    let high = haystack.length;
    let midpointIdx;

    do {
        midpointIdx = calculateMidpoint(low, high);

        if (needle === haystack[midpointIdx]) {
            return true;
        } else if (needle > haystack[midpointIdx]) {
            low = midpointIdx + 1;
        } else {
            high = midpointIdx;
        }
    } while (low < high);

    return false;
}
