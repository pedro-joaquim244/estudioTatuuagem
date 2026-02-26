import style from "./style.module.css"


export default function Servicos({ listaServicos }) {
    return (
        <div id="servicos"className={style.container}>
            <div className={style.titulo}>
                <h3>SERVIÇOS</h3>
                <h1>O que oferecemos</h1>
                <p>Oferecemos uma gama completa de serviços para atender todas as suas necessidades em arte corporal.</p>
            </div>

            <div className={style.servicos}>

                {listaServicos.map((servico, index) => (
                    <div className={style.servico} key={index}>
                        <div>
                            <div className={style.icone}>
                                <img src={servico.imagem} />
                            </div>
                        </div>

                        <div className={style.descricao}>
                            <h2 className={style.titulo}>{servico.tituloServico}</h2>
                            <p>{servico.descricao}</p>
                        </div>

                        <div className={style.preco}>
                            <p>A partir de R$: <br /> <b>{servico.preco}</b></p>
                        </div>
                        <p className={style.saibaMais}>Saiba mais</p>
                    </div>
                ))
                }


            </div>
        </div>
    )
}