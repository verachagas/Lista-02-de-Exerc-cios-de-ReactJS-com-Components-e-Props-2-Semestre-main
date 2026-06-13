import Comentario from "./Comentario";

function ListaComentarios() {
  return (
    <div>
      <Comentario
        autor="Maria"
        mensagem="Excelente conteúdo!"
      />

      <Comentario
        autor="Pedro"
        mensagem="Gostei bastante."
      />

      <Comentario
        autor="Ana"
        mensagem="Muito interessante."
      />
    </div>
  );
}

export default ListaComentarios;