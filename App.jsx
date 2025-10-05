import React, { useState, useEffect } from "react";

const initialBoard = Array(9).fill(null);

export default function TicTacToe() {
  const [board, setBoard] = useState(initialBoard);
  const [player, setPlayer] = useState("X");
  const [computer, setComputer] = useState("O");
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  // Winning combos
  const combos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (brd) => {
    for (let [a, b, c] of combos) {
      if (brd[a] && brd[a] === brd[b] && brd[a] === brd[c]) {
        return brd[a];
      }
    }
    return brd.includes(null) ? null : "Draw";
  };

  const handleClick = (i) => {
    if (!gameStarted || board[i] || winner || turn !== player) return;
    const newBoard = [...board];
    newBoard[i] = player;
    setBoard(newBoard);
    setTurn(computer);
  };

  const computerMove = () => {
    const empty = board
      .map((val, idx) => (val === null ? idx : null))
      .filter((v) => v !== null);
    if (empty.length === 0) return;
    const randomIndex = empty[Math.floor(Math.random() * empty.length)];
    const newBoard = [...board];
    newBoard[randomIndex] = computer;
    setBoard(newBoard);
    setTurn(player);
  };

  useEffect(() => {
    const result = checkWinner(board);
    if (result) {
      setWinner(result);
      setTimeout(() => {
        setBoard(initialBoard);
        setWinner(null);
        setTurn("X");
      }, 1500);
    } else if (turn === computer) {
      setTimeout(computerMove, 500);
    }
  }, [board, turn]);

  const startGame = (choice) => {
    setPlayer(choice);
    setComputer(choice === "X" ? "O" : "X");
    setGameStarted(true);
    setTurn("X");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">🎮 Tic Tac Toe</h1>

      {!gameStarted ? (
        <div className="space-x-4">
          <button
            onClick={() => startGame("X")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Play as X
          </button>
          <button
            onClick={() => startGame("O")}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            Play as O
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2 w-64">
            {board.map((cell, i) => (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className="w-20 h-20 bg-white border text-2xl font-bold"
              >
                {cell}
              </button>
            ))}
          </div>
          {winner && (
            <p className="mt-4 text-xl font-semibold">
              {winner === "Draw" ? "It's a draw!" : `${winner} wins!`}
            </p>
          )}
        </>
      )}
    </div>
  );
}
