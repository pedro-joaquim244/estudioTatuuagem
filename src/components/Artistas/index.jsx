import style from "./style.module.css"
import { FaInstagram } from "react-icons/fa";

export default function Artistas({
    imagem,
    nome,
    especialidades = [],
    instagram,
    destaque = false,
}) {
    return (
        <div className={style.card}>
            <img src={imagem} alt={nome} className={style.image} />

            <div className={style.overlay}>
                {destaque && (
                    <p className={style.destaque}>⭐ Artista perito</p>
                )}

                <h2 className={style.nome}>{nome}</h2>

                <div className={style.tags}>
                    {especialidades.map((item, index) => (
                        <span key={index} className={style.tag}>
                            {item}
                        </span>
                    ))}
                </div>

                <div className={style.instagram}>
                    <FaInstagram />
                    <span>@{instagram}</span>
                </div>
            </div>
        </div>
    );
}
