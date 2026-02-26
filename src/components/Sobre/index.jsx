import styles from "./style.module.css";
import sobreImg from "../../imagens/sobreimg.jpg";
import { FaAward, FaUsers, FaHourglassHalf, FaShieldAlt } from "react-icons/fa";

export default function Sobre() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
    
        <div className={styles.imageArea}>
          
          <img
  src={sobreImg}
  alt="Sobre nós"
  className={styles.image}
/>
        </div>

        {/* ========= TEXTO ========= */}
        <div className={styles.textArea}>
          <span className={styles.subtitulo}>SOBRE NÓS</span>

          <h2 className={styles.titulo}>
            Onde a arte encontra a pele
          </h2>

          <p className={styles.descricao}>
            Fundado em 2009, nosso estúdio nasceu da paixão por transformar histórias
            em arte. Cada tatuagem que criamos é uma peça única, desenvolvida em
            colaboração com nossos clientes para garantir que cada detalhe represente sua essência.
          </p>

          <p className={styles.descricao}>
            Nossa equipe de artistas premiados combina técnicas tradicionais com
            inovação, sempre priorizando a segurança e o conforto de quem confia em nosso trabalho.
          </p>

          {/* ========= NÚMEROS ========= */}
          <div className={styles.stats}>
            
            <div className={styles.statItem}>
              <div className={styles.iconBox}>
                <FaAward />
              </div>
              <div>
                <h3>15+</h3>
                <span>Anos de experiência</span>
              </div>
            </div>

            <div className={styles.statItem}>
              <div className={styles.iconBox}>
                <FaUsers />
              </div>
              <div>
                <h3>5000+</h3>
                <span>Clientes satisfeitos</span>
              </div>
            </div>

            <div className={styles.statItem}>
              <div className={styles.iconBox}>
                <FaHourglassHalf />
              </div>
              <div>
                <h3>10K+</h3>
                <span>Horas de trabalho</span>
              </div>
            </div>

            <div className={styles.statItem}>
              <div className={styles.iconBox}>
                <FaShieldAlt />
              </div>
              <div>
                <h3>100%</h3>
                <span>Materiais esterilizados</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}