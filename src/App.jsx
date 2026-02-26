import Header from "./components/Header";
import Hero from "./components/Hero";
import "./styles/App.css";
import Portfolio from "./components/Portfolio";
import NossaEquipe from "./components/Equipe";
import Servicos from "./components/servicos"
import Sobre from "./components/Sobre";
import Diferenciais from "./components/Diferenciais";
import Patrocinadores from "./components/Patrocinadores";
import Depoimentos from "./components/depoimentos";
import Footer from "./components/Footer";
import Contato from "./components/Contato";
import FAQ from "./components/FAQ";
import { listaServicos } from "./Data/servicos";
import { ListaDepoimentos } from "./Data/depoimentos";
import { ListaContato } from "./Data/contato";
import Artistas from "./components/Artistas";


function App() {
  return (
    <>
      <Header />
      <Hero />
      <Sobre />
      <Portfolio />
      <Diferenciais />
      <Servicos
        listaServicos={listaServicos}
      />
      <NossaEquipe />
      <Depoimentos
        ListaDepoimentos={ListaDepoimentos}
      />
      <FAQ/>
      <Patrocinadores />

      <Contato
        ListaContatos={ListaContato}
      />

      <Footer />


    </>
  );
}

export default App;