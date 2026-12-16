class Node<T> {
    public value: T;
    public next: Node<T> | null = null;

    constructor(item: T) {
        this.value = item;
    }
}

export default class Stack<T> {
    public length: number = 0;
    public head: Node<T> | null = null;

    constructor() {}

    push(item: T): void {
        const newNode = new Node(item);
        this.length++;

        if (!this.head) {
            this.head = newNode;
            return;
        }

        newNode.next = this.head;
        this.head = newNode;
    }
    pop(): T | undefined {
        if (!this.head) {
            return undefined;
        }

        const poppedNode = this.head;
        this.length--;

        this.head = this.head.next;
        poppedNode.next = null;
        return poppedNode.value;
    }
    peek(): T | undefined {
        return this.head?.value;
    }
}
