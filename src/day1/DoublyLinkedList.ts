class Node<T> {
    public value: T;
    public next: Node<T> | null = null;
    public prev: Node<T> | null = null;

    constructor(item: T) {
        this.value = item;
    }
}

export default class DoublyLinkedList<T> {
    public length: number = 0;
    public head: Node<T> | null = null;
    public tail: Node<T> | null = null;

    constructor() {}

    prepend(item: T): void {
        const node = new Node(item);
        this.length++;

        if (!this.head) {
            this.head = this.tail = node;
            return;
        }

        this.head.prev = node;
        node.next = this.head;
        this.head = node;
    }
    insertAt(item: T, idx: number): void {
        if (idx > this.length) return undefined;
        if (idx === this.length) {
            this.append(item);
            return;
        }
        if (idx === 0) {
            this.prepend(item);
            return;
        }
        const followingNode = this.getAt(idx);
        const newNode = new Node(item);
        this.length++;

        if (followingNode?.prev) {
            followingNode.prev.next = newNode;
            newNode.prev = followingNode.prev;
            followingNode.prev = newNode;
        }

        newNode.next = followingNode as Node<T>;
    }
    append(item: T): void {
        const node = new Node(item);
        this.length++;

        if (!this.tail) {
            this.tail = this.head = node;
            return;
        }

        this.tail.next = node;
        node.prev = this.tail;
        this.tail = node;
    }
    remove(item: T): T | undefined {
        const nodeToRemove = this.getNode(item);
        return this.remoteNode(nodeToRemove);
    }
    get(idx: number): T | undefined {
        const node = this.getAt(idx);
        return node?.value;
    }
    removeAt(idx: number): T | undefined {
        const nodeToRemove = this.getAt(idx);
        return this.remoteNode(nodeToRemove);
    }

    private getAt(idx: number): Node<T> | undefined {
        if (!this.head) return undefined;
        if (idx >= this.length) return undefined;

        for (
            let currentNode: Node<T> | null = this.head, nodeIdx = 0;
            currentNode;
            currentNode = currentNode.next, nodeIdx++
        ) {
            if (idx === nodeIdx) {
                return currentNode;
            }
        }

        return undefined;
    }

    private getNode(item: T): Node<T> | undefined {
        if (!this.head) return undefined;

        for (
            let currentNode: Node<T> | null = this.head;
            currentNode;
            currentNode = currentNode.next
        ) {
            if (currentNode.value === item) {
                return currentNode;
            }
        }

        return undefined;
    }

    private remoteNode(nodeToRemove: Node<T> | undefined) {
        if (!nodeToRemove) return undefined;

        this.length--;

        if (this.length === 0) {
            this.head = this.tail = null;
            nodeToRemove.next = null;
            nodeToRemove.prev = null;
            return nodeToRemove.value;
        }

        if (nodeToRemove.prev) {
            nodeToRemove.prev.next = nodeToRemove.next;
        } else {
            this.head = nodeToRemove.next;
        }

        if (nodeToRemove.next) {
            nodeToRemove.next.prev = nodeToRemove.prev;
        } else {
            this.tail = nodeToRemove.prev;
        }

        nodeToRemove.next = null;
        nodeToRemove.prev = null;

        return nodeToRemove.value;
    }
}
