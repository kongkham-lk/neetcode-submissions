class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let rows = Array.from({length: 9}, () => new Set());
        let cols = Array.from({length: 9}, () => new Set());
        let cell = Array.from({length: 9}, () => new Set());

        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board[0].length; c++) {
                if (board[r][c] != ".") {
                    let tar_cel = Math.floor(c/3) + Math.floor(r/3) * 3;
                    console.log(r,c,tar_cel);
                    if (rows[r].has(board[r][c]) || 
                        cols[c].has(board[r][c]) || 
                        cell[tar_cel].has(board[r][c]))
                        return false;
                    rows[r].add(board[r][c]);
                    cols[c].add(board[r][c]);
                    cell[tar_cel].add(board[r][c]);
                }
            }
        }
        return true;
    }
}
