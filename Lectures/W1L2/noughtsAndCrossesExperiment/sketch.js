const SIZE = 3;
const PLAYER1 = "X";
const PLAYER2 = "O";
const EMPTY = "";
let board = [];
let currentPlayer = PLAYER1;

function setup() {
    createCanvas(300, 300);
    textAlign(CENTER, CENTER);
    textSize(36);
    createBoard();
    drawBoard();
}

/**
 * Draws the board, including the lines and placed marks.
 */
function drawBoard() {
    background(255);
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            const cellContents = board[row][col];
            // Lines to separate the cells
            rect(col * width / SIZE, row * height / SIZE, width / SIZE, height / SIZE);
            text(cellContents, col * width / SIZE + width / (2 * SIZE), row * height / SIZE + height / (2 * SIZE));
        }
    }
}

function mouseClicked() {
    if (currentPlayer === PLAYER1 && mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        const col = getIndex(mouseX, width);
        const row = getIndex(mouseY, height);
        if (board[row][col] === EMPTY) {
            board[row][col] = PLAYER1;
            drawBoard();
            const gameOver = checkWinner();
            if (!gameOver) {
                currentPlayer = PLAYER2;
                setTimeout(takeComputerTurn, 500);
            }
        }
    }
}

function keyPressed() {
    // restarts the game (whether or not the current game is over!)
    stroke(0);
    currentPlayer = PLAYER1;
    createBoard();
    drawBoard();
}

/**
 * Draws a line to indicate the game has been won.
 * @param {number} fromRow The board row index of the start of the line
 * @param {number} fromCol The board column index of the start of the line
 * @param {number} toRow The board row index of the end of the line
 * @param {number} toCol The board column index of the end of the line
 */
function drawWinningLine(fromRow, fromCol, toRow, toCol) {
    stroke(255, 0, 0);
    const fromX = getLineCoord(fromCol);
    const fromY = getLineCoord(fromRow);
    const toX = getLineCoord(toCol);
    const toY = getLineCoord(toRow);
    line(fromX, fromY, toX, toY);
}

/**
 * Converts a row / column index to a pixel coordinate
 * @param {number} index The index in the board array, either row or column
 * @returns {number} One coordinate (x or y) of the centre of the cell at the index
 */
function getLineCoord(index) {
    const cellSize = width / SIZE;
    return index * cellSize + cellSize / 2;
}


/**
 * Checks if the player has won the game. This approach is very inefficient!
 * @returns {boolean} True if there is a winner, false otherwise.
 */
function checkWinner() {
    return checkDiagonalTLBR() || checkDiagonalBLTR()
            || checkHorizontal() || checkVertical();
}


/**
 * Checks if the player has a line from TL to BR.
 * @returns {boolean} True if the player has a line, false otherwise
 */
function checkDiagonalTLBR() {
    for (let i = 0; i < SIZE; i++) {
        if (board[i][i] !== currentPlayer) {
            return false;
        }
    }
    drawWinningLine(0, 0, SIZE - 1, SIZE - 1);
    return true;
}


/**
 * Checks if the player has a line from BL to TR.
 * @returns {boolean} True if the player has a line, false otherwise
 */
function checkDiagonalBLTR() {
    for (let i = 0; i < SIZE; i++) {
        if (board[SIZE - 1 - i][i] !== currentPlayer) {
            return false;
        }
    }
    drawWinningLine(SIZE - 1, 0, 0, SIZE - 1);
    return true;
}


/**
 * Checks if the player has a horizontal line.
 * @returns {boolean} True if the player has a line, false otherwise
 */
function checkHorizontal() {
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            if (board[row][col] !== currentPlayer) {
                break;
            }
            if (col === SIZE - 1) { // winner found
                drawWinningLine(row, 0, row, col);
                return true;
            }
        }
    }
    return false;
}


/**
 * Checks if the player has a vertical line.
 * @returns {boolean} True if the player has a line, false otherwise
 */
function checkVertical() {
    for (let col = 0; col < SIZE; col++) {
        for (let row = 0; row < SIZE; row++) {
            if (board[row][col] !== currentPlayer) {
                break;
            }
            if (row === SIZE - 1) { // winner found
                drawWinningLine(0, col, row, col);
                return true;
            }
        }
    }
    return false;
}


/**
 * Manages the computer's turn
 */
function takeComputerTurn() {
    const randomOrderRow = shuffle([0, 1, 2]);
    const randomOrderCol = shuffle([0, 1, 2]);
    for (const row of randomOrderRow) {
        for (const col of randomOrderCol) {
            if (board[row][col] === EMPTY) {
                board[row][col] = PLAYER2;
                drawBoard();
                const gameOver = checkWinner();
                if (!gameOver) {
                    currentPlayer = PLAYER1;
                }
                return; // exit the function after the computer has taken its turn
            }
        }
    }
    if (currentPlayer === PLAYER2) { // Unable to find an empty cell, so the game is a draw
        alert("It's a draw!");
    }
}

/**
 * Gets the index of the cell based on the coordinate.
 * @param {number} coord The coordinate of the cell.
 * @returns {number} The index of the cell.
 */
function getIndex(coord) {
    const cellSize = width / SIZE;
    return floor(coord / cellSize);
}


/**
 * Populates the board array. MODIFIED to test best and worst case scenarios for 
 * checking for a winner.
 */
function createBoard() {
    // board = []; // Initialise an empty array, the same way as a 1D array.

    // Best case scenario:
    // board = [[PLAYER1, EMPTY, PLAYER2],
    //          [EMPTY, PLAYER1, PLAYER2],
    //          [EMPTY, EMPTY, PLAYER1]];

    // Worst case scenario:
    board = [[PLAYER1, PLAYER2, PLAYER1],
             [PLAYER1, PLAYER1, PLAYER2],
             [PLAYER2, PLAYER1, PLAYER2]];

    // for (let row = 0; row < SIZE; row++) {
    //     board.push([]); // For each row, push an empty array to represent the columns of that row. The board is now a 2D array.
    //     for (let col = 0; col < SIZE; col++) {
    //         board[row].push(EMPTY); // Initialize each cell as an empty string
    //     }
    // }
}