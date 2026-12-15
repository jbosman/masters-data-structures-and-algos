function traverse(curr: BinaryNode<number> | null, path: number[]): void {
    if (!curr) return;

    path.push(curr.value);
    traverse(curr.left, path);
    traverse(curr.right, path);
}

export default function pre_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
