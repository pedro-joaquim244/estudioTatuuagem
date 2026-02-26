import styles from "./style.module.css";

import {
  FaShieldAlt,
  FaAward,
  FaClock,
  FaUserEdit,
  FaGem,
  FaHandsHelping,
} from "react-icons/fa";

function CardDiferencial({ icon, titulo, descricao }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconArea}>
        <div className={styles.iconBox}>
          {icon}
        </div>
        <h3 className={styles.titulo}>{titulo}</h3>
      </div>


      <p className={styles.descricao}>{descricao}</p>
    </div>
  );
}

export default function Diferenciais() {
  return (
    <section id="Diferenciais" className={styles.container}>
      <span className={styles.subtitulo}>DIFERENCIAIS</span>

      <h1 className={styles.tituloPrincipal}>
        Por que escolher a gente?
      </h1>

      <p className={styles.descricaoPrincipal}>
        Compromisso com excelência em cada detalhe. Sua satisfação e segurança
        são nossa prioridade.
      </p>

      <div className={styles.grid}>
        <CardDiferencial
          icon={<FaShieldAlt size={22} color="#000" />}
          titulo="SEGURANÇA TOTAL"
          descricao="Materiais 100% esterilizados e descartáveis, seguindo rigorosos protocolos de higiene e saúde."
        />

        <CardDiferencial
          icon={<FaAward size={22} color="#000" />}
          titulo="ARTISTAS PREMIADOS"
          descricao="Equipe reconhecida nacionalmente com prêmios em convenções de tatuagem ao redor do país."
        />

        <CardDiferencial
          icon={<FaClock size={22} color="#000" />}
          titulo="HORÁRIO FLEXÍVEL"
          descricao="Agendamento adaptável à sua rotina, incluindo atendimento em horários especiais."
        />

        <CardDiferencial
          icon={<FaUserEdit size={22} color="#000" />}
          titulo="ATENDIMENTO PERSONALIZADO"
          descricao="Consulta individual para entender sua história e criar um design único e exclusivo."
        />

        <CardDiferencial
          icon={<FaGem size={22} color="#000" />}
          titulo="QUALIDADE PREMIUM"
          descricao="Tintas importadas de alta qualidade que garantem cores vibrantes e durabilidade."
        />

        <CardDiferencial
          icon={<FaHandsHelping size={22} color="#000" />}
          titulo="PÓS-VENDA COMPLETO"
          descricao="Acompanhamento após a tatuagem com retoques gratuitos e suporte para cicatrização."
        />
      </div>
    </section>
  );
}