function CardComImagem({ imagem, titulo, texto }) {
  return (
    <div className="card">
      <img src={imagem} alt={titulo} width="200" />
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </div>
  );
}

export default CardComImagem;