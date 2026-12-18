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

        newNode.next = this.head;
        this.head = newNode;
    }
    pop(): T | undefined {
        if (!this.head) return undefined;
        const node = this.head;
        this.length--;
        this.head = this.head.next;
        node.next = null;
        return node.value;
    }
    peek(): T | undefined {
        return this.head?.value;
    }
}
