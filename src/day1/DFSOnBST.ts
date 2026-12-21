function traverse(node: BinaryNode<number> | null, needle: number): boolean {
    if (!node) return false;
    if (node.value === needle) return true;
    return traverse(node.left, needle) || traverse(node.right, needle);
}
export default function dfs(head: BinaryNode<number>, needle: number): boolean {
    if (!head) return false;
    return traverse(head, needle);
}
