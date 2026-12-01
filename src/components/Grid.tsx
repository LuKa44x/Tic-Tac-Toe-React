import { useState } from "react";

type simbolo = "X" | "O";

// possibili win condition da tenere in considerazione ( ancora non usato )
// const win_condition: string[] = [
//   "[0][1][2]",
//   "[3][4][5]",
//   "[6][7][8]",
//   "[0][4][8]",
//   "[2][4][6]",
//   "[0][3][6]",
//   "[1][4][7]",
//   "[2][5][8]",
// ];

function Grid() {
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
