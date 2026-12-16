function traverse(node: BinaryNode<number>, path: number[]) {
    path.push(node.value);
    if (node.left) traverse(node.left, path);
    if (node.right) traverse(node.right, path);
}

export default function pre_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
