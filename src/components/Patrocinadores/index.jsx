import img1 from "../../imagens/1.png";
import img2 from "../../imagens/2.png";
import img3 from "../../imagens/3.png";
import img4 from "../../imagens/4.png";
import img5 from "../../imagens/5.png";
import img6 from "../../imagens/PALM.png";
import styles from "./style.module.css";

export default function Patrocinadores() {
    return (
        <div id="Patrocinadores" className={styles.container}>
            <div className={styles.titulo}>
                <h3>NOSSOS PATROCINADORES</h3>

            </div>

            <div className={styles["Hobbies-wrapper"]}>
                <div className={styles.Hobbies}>
                    <img src={img1} />
                    <img src={img2} />
                    <img src={img3} />
                    <img src={img4} />
                    <img src={img5} />
                    <img src={img6} />


                    {/* DUPLICAÇÃO PARA LOOP INFINITO */}
                    <img src={img1} />
                    <img src={img2} />
                    <img src={img3} />
                    <img src={img4} />
                    <img src={img5} />
                    <img src={img6} />
                </div>
            </div>

        </div>

    )
}



