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
        const newNode = new Node(item);
        this.length++;

        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }

        this.head.prev = newNode;
        newNode.next = this.head;
        this.head = newNode;
    }
    insertAt(item: T, idx: number): void {
        if (idx > this.length) {
            return;
        }
        if (idx === this.length) {
            this.append(item);
            return;
        }
        if (!this.head) {
            this.prepend(item);
        }

        const followingNode = this.getAt(idx);
        if (!followingNode) return;

        const newNode = new Node(item);
        this.length++;

        if (followingNode?.prev) {
            followingNode.prev.next = newNode;
            newNode.prev = followingNode.prev;
        }

        newNode.next = followingNode;
        followingNode.prev = newNode;
    }
    append(item: T): void {
        const newNode = new Node(item);
        this.length++;

        if (!this.tail) {
            this.head = this.tail = newNode;
            return;
        }

        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
    }
    remove(item: T): T | undefined {
        const node = this.getNode(item);
        return this.removeNode(node);
    }
    get(idx: number): T | undefined {
        const node = this.getAt(idx);
        return node?.value;
    }
    removeAt(idx: number): T | undefined {
        const node = this.getAt(idx);
        return this.removeNode(node);
    }

    private getAt(idx: number): Node<T> | undefined {
        for (
            let currentNode = this.head, nodeIdx = 0;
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
        for (
            let currentNode = this.head, nodeIdx = 0;
            currentNode;
            currentNode = currentNode.next, nodeIdx++
        ) {
            if (item === currentNode.value) {
                return currentNode;
            }
        }

        return undefined;
    }

    private removeNode(node: Node<T> | undefined): T | undefined {
        if (!node) {
            return undefined;
        }

        this.length--;

        if (this.head === this.tail) {
            this.head = this.tail = null;
            return node.value;
        }

        if (node.prev) {
            node.prev.next = node.next;
        } else {
            this.head = node.next;
        }
        if (node.next) {
            node.next.prev = node.prev;
        } else {
            this.tail = node.prev;
        }

        node.prev = null;
        node.next = null;

        return node.value;
    }
}
