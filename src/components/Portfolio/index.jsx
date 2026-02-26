import style from './style.module.css'

import Realista from "../../imagens/Realista.jpg";
import Oriental from "../../imagens/Oriental.jpg";
import OldSchool from "../../imagens/old-school.jpg";
import FineLine from "../../imagens/fine-line.jpg";
import Blackwork from "../../imagens/blackwork.jpg";
import Aquarela from "../../imagens/Aquarela.webp";
import CardTattoo from "../../components/CardTattoo";
export default function Portfolio() {
    return (
    <section id="Portfolio" className={style.tudo}>
             <div className={style.titulo}>
                            <h3>Portfólio</h3>
                            <h1>Nossos trabalhos</h1>
                            <p>Cada peça conta uma história. Explore nossa galeria e inspire-se para sua próxima tatuagem.</p>
                        </div>
        <div className={style.portfolio}>
            <CardTattoo
                imagem={Realista}
                titulo="Coringa Realista"
                categoria="Realismo"
            />
            <CardTattoo
                imagem={Oriental}
                titulo="Capeta Oriental"
                categoria="Oriental"
            />
            <CardTattoo
                imagem={OldSchool}
                titulo="Urso e Caveira"
                categoria="Old School"
            />
            <CardTattoo
                imagem={FineLine}
                titulo="Ondas"
                categoria="Fine Line"
            />
            <CardTattoo
                imagem={Blackwork}
                titulo="Leão Blackwork"
                categoria="Blackwork"
            />
            <CardTattoo
                imagem={Aquarela}
                titulo="Leão colorido"
                categoria="Aquarela"
            />
        </div>
        </section>
    )
}