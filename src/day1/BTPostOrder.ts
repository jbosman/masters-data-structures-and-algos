function traverse(node: BinaryNode<number>, path: number[]) {
    if (node.left) traverse(node.left, path);
    if (node.right) traverse(node.right, path);
    path.push(node.value);
}

export default function post_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
