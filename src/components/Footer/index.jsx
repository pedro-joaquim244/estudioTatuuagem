import style from './style.module.css'
import Logo from '../../imagens/LOGO2.png'
import { FaTiktok, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.container}>
        
        {/* Coluna Logo */}
        <div className={style.brand}>
          <div className={style.logo}><img src={Logo} alt="Logo da empresa" /></div>

          <p className={style.text}>
            Tatuando pessoas desde 2001. 
            
          </p>

          <div className={style.social}>
            <FaTiktok />
            <FaTwitter />
            <FaInstagram />
          </div>
        </div>

        {/* Serviços */}
        <div className={style.column}>
          <h3>SERVIÇOS</h3>
          <a>Tatuagem personalizada</a>
          <a>Cover up</a>
          <a>Renovação</a>
          <a>Remoção a lazer</a>
        </div>

        {/* Estúdio */}
        <div className={style.column}>
          <h3>ESTÚDIO</h3>
          <a>Sobre nós</a>
          <a>Nossa equipe</a>
          <a>Galeria</a>
          <a>Depoimentos</a>
        </div>

        {/* Suporte */}
        <div className={style.column}>
          <h3>SUPORTE</h3>
          <a>FAQ</a>
          <a>Contato</a>
          <a>Política de privacidade</a>
          <a>Termos de uso</a>
        </div>

      </div>
    </footer>
  );
}