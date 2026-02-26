import FotoHero from "../../imagens/Foto-Tatuagem.hero.jpg";
import style from "./style.module.css";

export default function Hero() {
  return (
    <section
      className={style.hero}
      style={{ backgroundImage: `url(${FotoHero})` }}
    >
      <div className={style.overlay}></div>

      <div className={style.content}>
        <span className={style.badge}>
          ⭐ Estúdio premium de tatuagem
        </span>

        <h1 className={style.title}>
          ARTE QUE CONTA <br />
          <span>SUA HISTÓRIA</span>
        </h1>

        <p className={style.description}>
          Transformamos suas ideias em obras de arte permanentes.
          Cada traço é único, assim como você.
        </p>

        <div className={style.buttons}>
          <button className={style.primary}>
            Agende a sua sessão
          </button>

          <button className={style.secondary}>
            Ver portfólio
          </button>
        </div>
      </div>
    </section>
  );
}