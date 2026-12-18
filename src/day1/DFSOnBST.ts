function traverse(node: BinaryNode<number> | null, needle: number): boolean {
    if (!node) return false;
    if (node.value === needle) return true;
    return traverse(needle < node.value ? node.left : node.right, needle);
}

export default function dfs(head: BinaryNode<number>, needle: number): boolean {
    return traverse(head, needle);
}
