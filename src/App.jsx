import Perfil from "./components/Perfil";
import CardProduto from "./components/CardProduto";
import ListaUsuarios from "./components/ListaUsuarios";
import Post from "./components/Post";
import ListaComentarios from "./components/ListaComentarios";
import CardComImagem from "./components/CardComImagem";
import TabelaSimples from "./components/TabelaSimples";
import Aluno from "./components/Aluno";
import Menu from "./components/Menu";
import Layout from "./components/Layout";

function App() {
  const dados = [
    { nome: "Vera", idade: 47 },
    { nome: "Felipe", idade: 30 },
    { nome: "Natalia", idade: 27 }
  ];

  const itensMenu = [
    "Home",
    "Produtos",
    "Contato"
  ];

  return (
    <div>
      <Perfil
        nome="Vera"
        email="vera.barroso11@gmail.com"
        foto="/imagem.png"
      />

      <hr />

      <CardProduto
        nome="Notebook"
        preco={3500}
        descricao="Notebook para estudos."
      />

      <hr />

      <ListaUsuarios />

      <hr />

      <Post
        titulo="Aprendendo React"
        autor="Vera"
        conteudo="React facilita a criação de interfaces."
      />

      <hr />

      <ListaComentarios />

      <hr />

      <CardComImagem
        imagem="/paisagem.jpg"
        titulo="Paisagem"
        texto="Uma bela imagem de exemplo."
      />

      <hr />

      <TabelaSimples dados={dados} />

      <hr />

      <Aluno nome="Vera" nota={10} />

      <Aluno nome="Felipe" nota={4} />

      <hr />

      <Menu itens={itensMenu} />

      <hr />

      <Layout />
    </div>
  );
}

export default App;