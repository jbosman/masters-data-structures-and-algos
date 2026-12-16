function traverse(node: BinaryNode<number>, path: number[]) {
    if (node.left) traverse(node.left, path);
    path.push(node.value);
    if (node.right) traverse(node.right, path);
}

export default function in_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
