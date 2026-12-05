import { useState } from "react";
import { calculateWinner } from "../calculateWinner";
import type { simbolo } from "../types";

type GridProps = {
  incrementTurn: () => void;
  endGame: () => void;
  getSegno: (segno: simbolo) => void;
};

function Grid({ incrementTurn, endGame, getSegno }: GridProps) {
  const [griglia, setGriglia] = useState<(simbolo | "")[]>(Array(9).fill(""));
  const [segno, setSegno] = useState<simbolo>("X");

  function handleClick(index: number) {
    // La griglia nuova la costruisco io: così la controllo subito
    const next = griglia.map((value, i) => (i === index ? segno : value));
    setGriglia(next);
    setSegno((prev) => (prev === "X" ? "O" : "X"));
    incrementTurn();

    const winner = calculateWinner(next);
    if (winner) {
      getSegno(winner);
      endGame();
    } else if (next.every((cell) => cell !== "")) {
      endGame(); // pareggio
    }
  }

  return (
    <div className="grid">
      {griglia.map((cell, index) => (
        <button
          key={index}
          onClick={() => handleClick(index)}
          disabled={cell !== ""}
        >
          {cell}
        </button>
      ))}
    </div>
  );
}

export default Grid;
