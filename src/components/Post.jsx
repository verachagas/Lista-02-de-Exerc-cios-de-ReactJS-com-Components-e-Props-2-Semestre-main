function Post({ titulo, autor, conteudo }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <h4>Autor: {autor}</h4>
      <p>{conteudo}</p>
    </div>
  );
}

export default Post;