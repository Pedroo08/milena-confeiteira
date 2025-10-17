
import './App.css';
import Header from './componentes/header/header.jsx';
import Secao from './componentes/sobre/sobre.jsx';
import Galeria from './componentes/galeria/galeria.jsx';
import Cardapio from './componentes/cardapio/cardapio.jsx';
import Pedir from './componentes/pedir/pedir.jsx';
import Testemunhas from './componentes/testemunhas/testemunhas.jsx';
import Footer from './componentes/footer/footer.jsx';


function App() {
  return (
    <div className="App">      
       <Header className="App-header"/>
       <Secao className="App-sobre"/>
       <Galeria className="App-galeria"/>
       <Cardapio className="App-cardapio"/>
       <Pedir className="App-pedir"/>
       <Testemunhas className="App-testemunhas"/>
       <Footer className="App-footer"/>
    </div>
  );
}

export default App;
