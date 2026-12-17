export default function dfs(head: BinaryNode<number>, needle: number): boolean {
    const queue = [];
    queue.unshift(head);

    while (queue.length) {
        const currentNode = queue.shift();
        if (currentNode?.value === needle) return true;
        if (currentNode?.left) queue.unshift(currentNode.left);
        if (currentNode?.right) queue.unshift(currentNode.right);
    }

    return false;
}
