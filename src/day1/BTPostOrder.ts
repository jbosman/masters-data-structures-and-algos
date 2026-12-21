function traverse(node: BinaryNode<number> | null, path: number[]) {
    if (!node) return;

    traverse(node.left, path);
    traverse(node.right, path);
    path.push(node.value);
}

export default function post_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
