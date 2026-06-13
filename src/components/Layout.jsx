import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

function Layout() {
  return (
    <div>
      <Header titulo="Meu Site React" />

      <Main conteudo="Conteúdo principal da página." />

      <Footer texto="© 2026 - Todos os direitos reservados." />
    </div>
  );
}

export default Layout;