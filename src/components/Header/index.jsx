import style from "./style.module.css"
import Logo from "../../imagens/Logo.jpg"
import { BookOpen } from "lucide-react";
import { Link } from "react-scroll";
import seta from "../../imagens/seta.png"

export default function Header() {
    return (
        <header id="header" className={style.header}>
            <a className={style.voltarCima} href="#header">
                    <img src={seta} alt="" />
                  </a>
            <Link to="home" smooth={true} duration={500}>
                <img src={Logo} alt="Logo" />
            </Link>

            <nav className={style.menu}>
                <Link to="Portfolio" smooth={true} duration={500}>
                    Portifólo
                </Link>

                <Link to="Diferenciais" smooth={true} duration={500}>
                    Diferenciais
                </Link>

                <Link to="servicos" smooth={true} duration={500}>
                    Serviços
                </Link>

                <Link to="Equipe" smooth={true} duration={500}>
                    Nossa equipe
                </Link>

                <Link to="Depoimentos" smooth={true} duration={500}>
                    Depoimentos
                </Link>

                <Link to="Patrocinadores" smooth={true} duration={500}>
                    Patrocinadores
                </Link>

                <Link to="Contato" smooth={true} duration={500}>
                    Contato
                </Link>
            </nav>

            <button  className={style.button}>
                <BookOpen size={18} />
                Agendar
            </button>
        </header>
    )
}