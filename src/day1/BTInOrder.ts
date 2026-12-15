function traverse(curr: BinaryNode<number> | null, path: number[]): void {
    if (!curr) return;

    traverse(curr.left, path);
    path.push(curr.value);
    traverse(curr.right, path);
}
export default function in_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
