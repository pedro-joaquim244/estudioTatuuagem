import style from "./style.module.css"
import Logo from "../../imagens/Logo.jpg"
import { BookOpen } from "lucide-react";

export default function Header() {
    return (
        <header className={style.header}>
            <a href="#"><img src={Logo} alt="" /></a>
            <nav className={style.menu}>
                <a href="#MeusGostos">Sobre</a>
                <a href="#MinhaHistoria">Galeria</a>
                <a href="#MeuFuturo">Serviços</a>
                <a href="#MeuFuturo">Artistas</a>
                <a href="#MeuFuturo">Preços</a>
                <a href="#MeuFuturo">Contatos</a>
            </nav>
            <button className={style.button}>
                <BookOpen size={18} />
                Agendar
            </button>

        </header>
    )
}