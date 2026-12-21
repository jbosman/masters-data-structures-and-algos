const queue: BinaryNode<number>[] = [];

function enqueue(node: BinaryNode<number>) {
    queue.push(node);
}

function dequeue(): BinaryNode<number> {
    return queue.shift() as BinaryNode<number>;
}

export default function bfs(head: BinaryNode<number>, needle: number): boolean {
    if (head) enqueue(head);

    while (queue.length) {
        const currentNode = dequeue();

        if (currentNode.value === needle) {
            return true;
        }

        if (currentNode.left) enqueue(currentNode.left);
        if (currentNode.right) enqueue(currentNode.right);
    }

    return false;
}
