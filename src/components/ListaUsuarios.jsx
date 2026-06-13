import Usuario from "./Usuario";

function ListaUsuarios() {
  return (
    <div>
      <Usuario nome="Natalia" idade={27} />
      <Usuario nome="Felipe" idade={30} />
      <Usuario nome="Vera" idade={48} />
    </div>
  );
}

export default ListaUsuarios;