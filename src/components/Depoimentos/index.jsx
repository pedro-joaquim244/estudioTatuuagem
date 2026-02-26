import style from "./style.module.css"

export default function Depoimentos({ ListaDepoimentos }) {
    return (
        <div id="Depoimentos" className={style.container}>
            <div className={style.titulo}>
                <h3>DEPOIMENTOS</h3>
                <h1>O que dizem nosso clientes</h1>
                <p>A satisfação de nossos clientes é nossa maior recompensa. Veja o que eles têm a dizer sobre sua experiência conosco.</p>
            </div>

            <div className={style.depoimentos}>

                {/* A função ".map" serve para criar um o que será colocado dentro de um array*/}
                {ListaDepoimentos.map((depoimento, index) => (
                    <div key={index} className={style.depoimento}>
                        <div className={style.perfil}>
                            <img src={depoimento.imagem} />
                            <div className={style.nome}>
                                <h2>{depoimento.nome}</h2>
                                <p>{depoimento.servico}</p>
                            </div>
                        </div>

                        <p className={style.estrelas}>{depoimento.estrelas}</p>

                        <div className={style.descricao}><i>{depoimento.descricao}</i></div>
                    </div>

                ))
                }

            </div>
        </div>
    )
}