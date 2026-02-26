import style from "./style.module.css"

export default function CardTattoo({ imagem, titulo, categoria }) {
  return (

    <div className={style.card}>
      <img src={imagem} alt={titulo} />

      <div className={style.overlay}>
        <h3>{titulo}</h3>
        <span>{categoria}</span>
      </div>
    </div>


  )
}