import { useState } from "react";
import style from "./style.module.css";

export default function Pergunta({ pergunta, resposta }) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className={`${style.cartao} ${aberto ? style.expandido : ""}`}>
      
      <div className={style.topo}>
        <h2 className={style.pergunta}>{pergunta}</h2>

        <button
          className={`${style.botao} ${aberto ? style.girar : ""}`}
          onClick={() => setAberto(!aberto)}
        >
          ▼
        </button>
      </div>

      <div className={`${style.resposta} ${aberto ? style.mostrar : ""}`}>
        <p>{resposta}</p>
      </div>

    </div>
  );
}