const directions = [
    [1, 0], // Up
    [0, 1], // Right
    [-1, 0], // Down
    [0, -1], // Left
];

function isOutOfBounds(current: Point, maze: string[]): Boolean {
    const { x, y } = current;
    if (x < 0 || x >= maze[y].length) return true;
    if (y < 0 || y >= maze.length) return true;
    return false;
}

function isWall(current: Point, maze: string[], wall: string): Boolean {
    const { x, y } = current;
    return maze[y][x] === wall;
}

function isVisited(current: Point, visited: Boolean[][]): Boolean {
    const { x, y } = current;
    return visited[y][x];
}

function isEnd(current: Point, end: Point) {
    return current.x === end.x && current.y === end.y;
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
    if (isOutOfBounds(current, maze)) return false;
    if (isWall(current, maze, wall)) return false;
    if (isVisited(current, visited)) return false;
    if (isEnd(current, end)) {
        path.push(current);
        return true;
    }

    visited[current.y][current.x] = true;
    path.push(current);

    for (let i = 0; i < directions.length; i++) {
        const [x, y] = directions[i];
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
    const visited: Boolean[][] = maze.map((mazeLine) =>
        mazeLine.split("").map(() => false),
    );
    const path: Point[] = [];

    walk(maze, wall, start, end, start, visited, path);

    return path;
}
