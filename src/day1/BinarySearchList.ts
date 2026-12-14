export default function bs_list(haystack: number[], needle: number): boolean {
    // [low, high)
    let low = 0;
    let high = haystack.length;
    let midpoint;

    do {
        midpoint = low + Math.floor((high - low) / 2);

        if (needle === haystack[midpoint]) {
            return true;
        } else if (needle > haystack[midpoint]) {
            low = midpoint + 1;
        } else {
            high = midpoint;
        }
    } while (low < high);

    return false;
}
