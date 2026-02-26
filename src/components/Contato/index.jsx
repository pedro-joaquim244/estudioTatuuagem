import style from "./style.module.css";

export default function Contato({ ListaContatos }) {
    return (
        <div id="Contato"className={style.container}>
            <div className={style.titulo}>
                <h3>CONTATO</h3>
                <h1>O que Vamos conversar ?</h1>
                <p>Entre em contato para agendar sua consulta ou tirar qualquer dúvida. Estamos prontos para transformar sua ideia em arte.</p>
            </div>

            <div className={style.containerContato}>
                <div className={style.informacoesContainer}>
                    {ListaContatos.map((contato, index) => (
                        <div key={index} className={style.contato}>
                            <div className={style.local}>
                                <div className={style.infos}>
                                    <div className={style.icone}><img src={contato.imagem} /></div>
                                    <div>
                                        <p>{contato.espec}</p>
                                        <h2>{contato.info}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>

                    ))}
                    <br />
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d929.5843079311269!2d-48.30181376065764!3d-21.258114674468363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b96b83d82448fd%3A0x46e60858373c9de9!2sSesi!5e0!3m2!1spt-BR!2sbr!4v1771871926545!5m2!1spt-BR!2sbr" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div className={style.cadastro}>

                    <div className={style.nome}>
                        <h2>Nome</h2>
                        <input type="text" placeholder="Digite seu Nome" />
                    </div>
                    <div className={style.contatos}>
                        <div>
                            <h2>E-mail</h2>
                            <input type="text" placeholder="Digite seu e-mail" />
                        </div>
                        <div>
                            <h2>Telefone</h2>
                            <input type="text" placeholder="(xx) xxxxx-xxxx" />
                        </div>
                    </div>
                    <div className={style.mensagem}>
                        <h2>Mensagem</h2>
                        <textarea placeholder="Digite sua mensagem"></textarea>
                    </div>
                    <button>Enviar mensagem</button>
                </div>

            </div>
        </div>
    )
}