import { useState, useEffect } from "react";

import type { simbolo } from "../types";

// possibili win condition da tenere in considerazione ( ancora non usato )
const win_condition: string[] = [
  "0,1,2",
  "3,4,5",
  "6,7,8",
  "0,4,8",
  "2,4,6",
  "0,3,6",
  "1,4,7",
  "2,5,8",
];
type GridProps = {
  incrementTurn: () => void;
  endGame: () => void;
  getSegno: (segno: simbolo) => void;
  checkDraw: () => void;
};

function Grid({ incrementTurn, endGame, getSegno, checkDraw }: GridProps) {
  const [griglia, setGriglia] = useState<(simbolo | "")[]>([
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [segno, setSegno] = useState<simbolo>("X");

  useEffect(() => {
    checkWin();
    checkDraw();
  }, [griglia]);

  function resetGriglia() {
    setGriglia(Array(9).fill(""));
  }
  function checkWin() {
    let win: string[][] = [];

    win_condition.forEach((e) => {
      win.push(e.split(","));
    });
    win.some((e) => control(Number(e[0]), Number(e[1]), Number(e[2])));
  }

  function control(first: number, second: number, third: number) {
    if (
      griglia[first] === "" ||
      griglia[second] === "" ||
      griglia[third] === ""
    )
      return false;

    if (
      griglia[first] === griglia[second] &&
      griglia[first] === griglia[third]
    ) {
      getSegno(griglia[first]);
      resetGriglia();
      endGame();
      return true;
    }
    return false;
  }

  function handleClick(index: number) {
    setGriglia((prev) => prev.map((value, i) => (i === index ? segno : value)));
  }

  function toggleSegno() {
    setSegno((prev) => (prev === "X" ? "O" : "X"));
  }
  return (
    <div className="grid">
      {griglia.map((_, index) => (
        <button
          key={index}
          onClick={() => {
            handleClick(index);
            toggleSegno();
            incrementTurn();
          }}
          disabled={griglia[index] !== ""}
        >
          {griglia[index]}
        </button>
      ))}
    </div>
  );
}

export default Grid;
