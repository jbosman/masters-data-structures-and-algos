function traverse(curr: BinaryNode<number> | null, path: number[]): void {
    if (!curr) return;

    traverse(curr.left, path);
    traverse(curr.right, path);
    path.push(curr.value);
}
export default function post_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
