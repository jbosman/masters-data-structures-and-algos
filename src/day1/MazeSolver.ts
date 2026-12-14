const directions = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];

function walk(
    maze: string[],
    wall: string,
    start: Point,
    end: Point,
    current: Point,
    visited: Boolean[][],
    path: Point[],
) {
    // If we're out of bounds
    if (current.y >= maze.length || current.y < 0) return false;
    if (current.x >= maze[current.y].length || current.x < 0) return false;
    // If we hit a wall
    if (maze[current.y][current.x] === wall) return false;
    // If we reach the end
    if (current.y === end.y && current.x === end.x) {
        path.push(current);
        return true;
    }
    // If we've visited the point
    if (visited[current.y][current.x]) return false;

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
                { y: current.y + y, x: current.x + x },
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
