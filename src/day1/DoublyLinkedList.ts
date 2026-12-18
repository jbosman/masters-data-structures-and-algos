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
        if (idx === 0) {
            this.prepend(item);
            return;
        }
        if (idx === this.length) {
            this.append(item);
            return;
        }

        const followingNode = this.getAt(idx);
        if (followingNode) {
            const newNode = new Node(item);
            this.length++;

            if (followingNode.prev) {
                followingNode.prev.next = newNode;
            } else {
                this.head = newNode;
            }

            newNode.next = followingNode;
        }
    }
    append(item: T): void {
        const newNode = new Node(item);
        this.length++;

        if (!this.tail) {
            this.tail = this.head = newNode;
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
        return this.getAt(idx)?.value;
    }
    removeAt(idx: number): T | undefined {
        const node = this.getAt(idx);
        if (!node) return undefined;
        return this.removeNode(node);
    }

    private getAt(idx: number): Node<T> | undefined {
        if (!this.head) return undefined;
        if (idx >= this.length || idx < 0) return undefined;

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

    private removeNode(node: Node<T> | undefined): T | undefined {
        if (!this.head) return undefined;
        if (!node) return undefined;
        this.length--;

        if (this.length === 0) {
            this.head = this.tail = null;
        } else {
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
        }

        node.next = null;
        node.prev = null;
        return node.value;
    }
}
