class Node<T> {
    public value: T;
    public next: Node<T> | null = null;

    constructor(item: T) {
        this.value = item;
    }
}

export default class Queue<T> {
    public length: number = 0;
    public head: Node<T> | null = null;
    public tail: Node<T> | null = null;

    constructor() {}

    enqueue(item: T): void {
        const newNode = new Node(item);
        this.length++;

        if (!this.tail) {
            this.head = this.tail = newNode;
            return;
        }

        this.tail.next = newNode;
        this.tail = newNode;
    }
    deque(): T | undefined {
        if (!this.head) return undefined;
        const node = this.head;
        this.length--;

        if (this.length === 0) {
            this.head = this.tail = null;
            return node.value;
        }

        this.head = this.head.next;
        node.next = null;
        return node.value;
    }
    peek(): T | undefined {
        return this.head?.value;
    }
}
