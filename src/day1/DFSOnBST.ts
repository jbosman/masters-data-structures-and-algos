const queue: BinaryNode<number>[] = [];

function enqueue(item: BinaryNode<number>): void {
    queue.push(item);
}

function dequeue(): BinaryNode<number> | undefined {
    return queue.shift();
}

export default function dfs(head: BinaryNode<number>, needle: number): boolean {
    enqueue(head);

    while (queue.length) {
        const currentNode = dequeue() as BinaryNode<number>;

        if (currentNode?.value === needle) {
            return true;
        }
        if (currentNode.left) enqueue(currentNode.left);
        if (currentNode.right) enqueue(currentNode.right);
    }

    return false;
}
