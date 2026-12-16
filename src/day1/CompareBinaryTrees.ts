function traverse(
    a: BinaryNode<number> | null,
    b: BinaryNode<number> | null,
): boolean {
    if (!a && !b) return true;
    if (a === null || b === null) return false;
    if (a?.value !== b?.value) return false;

    return traverse(a.left, b.left) && traverse(a.right, b.right);
}

export default function compare(
    a: BinaryNode<number> | null,
    b: BinaryNode<number> | null,
): boolean {
    return traverse(a, b);
}
