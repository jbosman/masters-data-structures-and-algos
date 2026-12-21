function calculateJump(length: number): number {
    return Math.floor(Math.sqrt(length));
}

export default function two_crystal_balls(breaks: boolean[]): number {
    let jump = calculateJump(breaks.length);

    let i = 0;
    for (; i < breaks.length; i += jump) {
        if (breaks[i]) {
            break;
        }
    }

    for (let j = i - jump + 1; j < i; j++) {
        if (breaks[j]) {
            return j;
        }
    }

    return -1;
}
