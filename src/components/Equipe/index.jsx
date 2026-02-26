import style from "./style.module.css";
import Artistas from "../../components/Artistas";

import Artista1 from "../../imagens/artista1.JPEG";
import Artista2 from "../../imagens/artista2.jpg";
import Artista3 from "../../imagens/artista3.jpg";

export default function NossaEquipe() {
    return (
        <section id="Equipe" className={style.section}>

            <div className={style.container}>
                <div className={style.titulo}>
                    <h3>NOSSA EQUIPE</h3>
                    <h1>Artistas premiados</h1>
                    <p>conheca os talentos por trás das obras que marcam vidas. cada aertista traz uma perspectiva única e anos de dedicação.</p>
                </div>
                </div>

                <div className={style.grid}>
                    <Artistas
                        imagem={Artista1}
                        nome="João Almeida"
                        especialidades={["Cartoon", "Fine Line", "Oriental"]}
                        instagram="J.Silva"
                        destaque
                    />

                    <Artistas
                        imagem={Artista2}
                        nome="Caio Silveira"
                        especialidades={["Old School", "Realista", "Animais"]}
                        instagram="C.Silveira"
                        destaque
                    />

                    <Artistas
                        imagem={Artista3}
                        nome="Marcio Muller"
                        especialidades={["Blackwork", "Realista", "Aquarela"]}
                        instagram="M.Muller"
                        destaque
                    />
                </div>

        </section>
    );
}