import { useRef, useState } from "react";
import "./App.css";
import Grid from "./components/Grid.tsx";
import type { players } from "./types.ts";
import { errorValidation } from "./validation.ts";
function App() {
  const player1 = useRef<players>({
    name: "",
    symbol: "X",
    winCounter: 0,
  });

  const player2 = useRef<players>({
    name: "",
    symbol: "O",
    winCounter: 0,
  });

  const [game, setGame] = useState({
    state: "Inizio",
    turnCounter: 1,
    winner: "",
  });
  function incrementTurn() {
    setGame((prev) => ({
      ...prev,
      turnCounter: prev.turnCounter + 1,
    }));
  }

  function checkDraw() {
    if (game.turnCounter === 10) endGame();
  }

  function endGame() {
    setGame((prev) => ({
      ...prev,
      state: "Fine",
      turnCounter: 1,
    }));
  }

  function getSegno(symbol: any) {
    if (symbol === player1.current.symbol) {
      setGame((prev) => ({
        ...prev,
        winner: player1.current.name ?? "",
      }));
      player1.current.winCounter += 1;
    } else {
      setGame((prev) => ({
        ...prev,
        winner: player2.current.name ?? "",
      }));
      player2.current.winCounter += 1;
    }
  }
  return (
    <div>
      {game.state === "Inizio" && (
        <div>
          <input
            onChange={(event) => {
              player1.current.name = event.target.value;
              console.log(player1.current.name);
            }}
            type="text"
            name="player"
            id="player1"
            placeholder="Player 1"
          />
          <input
            onChange={(event) => {
              player2.current.name = event.target.value;
              console.log(player2.current.name);
            }}
            type="text"
            name="player"
            id="player2"
            placeholder="Player 2"
          />
          <button
            onClick={() => {
              if (
                errorValidation(player1.current.name) === true ||
                errorValidation(player2.current.name) === true
              )
                return alert("Inserisci i nomi dei giocatori");
              else {
                setGame((prev) => ({
                  ...prev,
                  state: "Svolgimento",
                }));
              }
            }}
          >
            Gioca
          </button>
        </div>
      )}
      {game.state === "Svolgimento" && (
        <>
          <p>Turno numero: {game.turnCounter}</p>
          {game.turnCounter % 2 !== 0 ? (
            <p>
              Turno di {player1.current.name} -( {player1.current.symbol} )
            </p>
          ) : (
            <p>
              Turno di {player2.current.name} -( {player2.current.symbol} )
            </p>
          )}
          <h2>{player1.current.name}</h2>
          <p>Segno: {player1.current.symbol}</p>
          <p>Win: {player1.current.winCounter}</p>
          <Grid
            incrementTurn={incrementTurn}
            endGame={endGame}
            getSegno={getSegno}
            checkDraw={checkDraw}
          ></Grid>
          <h2>{player2.current.name}</h2>
          <p>Segno: {player2.current.symbol}</p>
          <p>Win: {player2.current.winCounter}</p>
        </>
      )}
      {game.state === "Fine" && (
        <div>
          <h3>Game Finito</h3>
          <button
            onClick={() =>
              setGame((prev) => ({
                ...prev,
                state: "Svolgimento",
                turnCounter: 1,
                winner: "",
              }))
            }
          >
            Rematch
          </button>
          {game.winner === player1.current.name && (
            <p>{player1.current.name} VINCE</p>
          )}
          {game.winner === player2.current.name && (
            <p>{player2.current.name} VINCE</p>
          )}
          {game.winner === "" && <p>PAREGGIO</p>}

          <p>{player1.current.winCounter}</p>
          <p>{player2.current.winCounter}</p>
        </div>
      )}
    </div>
  );
}

export default App;
