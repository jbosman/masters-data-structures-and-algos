const directions = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];

function isCurrentPointWall(current: Point, maze: string[], wall: string) {
    return maze[current.y][current.x] === wall;
}

function isCurrentPointOutOfBounds(current: Point, maze: string[]): Boolean {
    if (current.y < 0 || current.y >= maze.length) return true;
    if (current.x < 0 || current.x >= maze[current.y].length) return true;
    return false;
}

function isCurrentPointVisited(current: Point, visited: Boolean[][]) {
    return visited[current.y][current.x];
}

function isCurrentPointTheEnd(current: Point, end: Point) {
    return current.y === end.y && current.x === end.x;
}

function walk(
    maze: string[],
    wall: string,
    start: Point,
    end: Point,
    current: Point,
    visited: Boolean[][],
    path: Point[],
) {
    if (isCurrentPointWall(current, maze, wall)) return false;
    if (isCurrentPointOutOfBounds(current, maze)) return false;
    if (isCurrentPointVisited(current, visited)) return false;
    if (isCurrentPointTheEnd(current, end)) {
        path.push(current);
        return true;
    }

    visited[current.y][current.x] = true;

    path.push(current);

    for (let i = 0; i < directions.length; i++) {
        const [y, x] = directions[i];
        if (
            walk(
                maze,
                wall,
                start,
                end,
                { x: current.x + x, y: current.y + y },
                visited,
                path,
            )
        ) {
            return true;
        }
    }

    path.pop();

    return false;
}

export default function solve(
    maze: string[],
    wall: string,
    start: Point,
    end: Point,
): Point[] {
    const visited: Boolean[][] = maze.map((line) =>
        line.split("").map(() => false),
    );
    const path: Point[] = [];

    walk(maze, wall, start, end, start, visited, path);

    return path;
}
