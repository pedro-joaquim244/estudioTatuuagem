import style from './style.module.css';
import Pergunta from "../pergunta"
export default function FAQ(){
return(
    
    <div className={style.FAQ}>
<div className={style.titulo}>
<h2>FAQ</h2>
<h1>Perguntas frequentes</h1>
<p>tire suas dúvidas sobre nossos serviços e processos.</p>
</div>

<div className={style.perguntas}>
    <Pergunta pergunta={"O que eu preciso saber antes de fazer uma tatuagem?"} resposta={"Não se engane, dói sim!"}/>
    <Pergunta pergunta={"Escolha o tatuador pela especialização dele."} resposta={"tatuadores por mitas vezes são especializados em alguns aestilos de arte"}/>
    <Pergunta pergunta={"Cuidado com o Sol"} resposta={"Evite pegar sol intenso ou ficar com a pele descascando na área a ser tatuada."}/>
</div>

</div>

)

}