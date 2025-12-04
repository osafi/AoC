/**
 * Grid and matrix utility functions for Advent of Code solutions
 */

/**
 * Iterator for traversing a 2D matrix
 * @param {Array<Array>} matrix - 2D matrix to iterate
 * @param {number} xOffset - Offset from edges in x direction (default: 0)
 * @param {number} yOffset - Offset from edges in y direction (default: 0)
 * @yields {Array} [value, x, y] for each cell
 */
function* matrixIterator(matrix, xOffset = 0, yOffset = 0) {
    for (let x = xOffset; x < matrix.length - xOffset; x++) {
        for (let y = yOffset; y < matrix[x].length - yOffset; y++) {
            const value = matrix[x][y];
            yield [value, x, y];
        }
    }
}

/**
 * Parse a grid string into a 2D array of characters
 * @param {string} input - Grid string with newline-separated rows
 * @returns {Array<Array<string>>} 2D array of characters
 */
function parseCharGrid(input) {
    return input.split('\n').map(row => Array.from(row));
}

/**
 * Parse a grid string into a 2D array of integers
 * @param {string} input - Grid string with newline-separated rows
 * @returns {Array<Array<number>>} 2D array of integers
 */
function parseIntGrid(input) {
    return input.split('\n').map(row => Array.from(row).map(ch => +ch));
}

/**
 * Get adjacent cells (4-directional: up, down, left, right)
 * @param {Array<Array>} grid - 2D grid
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @returns {Array<Array>} Array of [value, x, y] for adjacent cells
 */
function getAdjacent4(grid, x, y) {
    const adjacent = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    
    for (const [dx, dy] of directions) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < grid.length && ny >= 0 && ny < grid[0].length) {
            adjacent.push([grid[nx][ny], nx, ny]);
        }
    }
    
    return adjacent;
}

/**
 * Get adjacent cells (8-directional: includes diagonals)
 * @param {Array<Array>} grid - 2D grid
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @returns {Array<Array>} Array of [value, x, y] for adjacent cells
 */
function getAdjacent8(grid, x, y) {
    const adjacent = [];
    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1]
    ];
    
    for (const [dx, dy] of directions) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < grid.length && ny >= 0 && ny < grid[0].length) {
            adjacent.push([grid[nx][ny], nx, ny]);
        }
    }
    
    return adjacent;
}

/**
 * Manhattan distance between two points
 * @param {number} x1 - X coordinate of first point
 * @param {number} y1 - Y coordinate of first point
 * @param {number} x2 - X coordinate of second point
 * @param {number} y2 - Y coordinate of second point
 * @returns {number} Manhattan distance
 */
function manhattanDistance(x1, y1, x2, y2) {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}

module.exports = {
    matrixIterator,
    parseCharGrid,
    parseIntGrid,
    getAdjacent4,
    getAdjacent8,
    manhattanDistance
};
