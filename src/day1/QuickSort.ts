function qs(arr: number[], low: number, high: number): void {
    if (low >= high) return;

    const pivotIdx = partition(arr, low, high);

    qs(arr, low, pivotIdx - 1);
    qs(arr, pivotIdx + 1, high);
}

function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high];

    let pivotIdx = low - 1;
    for (let i = low; i < high; i++) {
        if (arr[i] <= pivot) {
            pivotIdx++;
            const temp = arr[pivotIdx];
            arr[pivotIdx] = arr[i];
            arr[i] = temp;
        }
    }

    pivotIdx++;
    arr[high] = arr[pivotIdx];
    arr[pivotIdx] = pivot;

    return pivotIdx;
}

export default function quick_sort(arr: number[]): void {
    qs(arr, 0, arr.length - 1);
}
