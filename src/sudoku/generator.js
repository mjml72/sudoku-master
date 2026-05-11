// Tablero vacío de 9x9
let board = Array.from({ length: 9 }, () => Array(9).fill(0));

function isOk(board, row, col, num) {
    for (let i = 0; i < 9; i++) {
        // Verifica fila, columna y el bloque de 3x3
        if (board[row][i] === num || board[i][col] === num) return false;
        let startRow = 3 * Math.floor(row / 3), startCol = 3 * Math.floor(col / 3);
        if (board[startRow + Math.floor(i / 3)][startCol + i % 3] === num) return false;
    }
    return true;
}

function fillSudoku(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
                for (let num of nums) {
                    if (isOk(board, row, col, num)) {
                        board[row][col] = num;
                        if (fillSudoku(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}
fillSudoku(board);
console.log(board);