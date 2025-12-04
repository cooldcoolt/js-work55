"use strict";
const root = document.getElementById("root");
if (!root)
    throw new Error("Element with id 'root' not found");
const container = root.querySelector(".container");
if (!container)
    throw new Error("Element with class 'container' not found inside #root");
const chess_board = container.querySelector(".chess_board");
if (!chess_board)
    throw new Error("Element with class 'chess_board' not found inside .container");
const buildBoard = (boardSize, cellSize) => {
    chess_board.innerHTML = "";
    for (let row = 0; row < boardSize; row++) {
        const line = document.createElement("div");
        line.classList.add("line");
        line.style.display = "flex";
        line.style.width = "fit-content";
        line.style.gap = "1px";
        for (let col = 0; col < boardSize; col++) {
            const cell = document.createElement("div");
            cell.style.color = "transparent";
            cell.style.width = cellSize;
            cell.style.height = cellSize;
            cell.style.display = "block";
            const isWhite = (row + col) % 2 === 0;
            cell.style.backgroundColor = isWhite ? "white" : "black";
            // keep a semantic symbol for potential console-printed board
            cell.textContent = isWhite ? "\u25A1" : "\u25A0";
            line.appendChild(cell);
        }
        chess_board.appendChild(line);
    }
};
const createBoard = (boardSize) => {
    const board = [];
    for (let row = 0; row < boardSize; row++) {
        const line = [];
        for (let col = 0; col < boardSize; col++) {
            const cell = (row + col) % 2 === 0 ? "\u25A1" : "\u25A0";
            line.push(cell);
        }
        board.push(line);
    }
    return board;
};
const printBoard = (board) => {
    const output = board.map((line) => line.join(" ")).join("\n");
    console.log(output);
};
// Demo
buildBoard(10, "40px");
printBoard(createBoard(10));
