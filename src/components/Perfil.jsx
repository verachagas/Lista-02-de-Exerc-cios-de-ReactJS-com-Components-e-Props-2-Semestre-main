function Perfil({ nome, email, foto }) {
  return (
    <div>
      <img src={foto} alt={nome} width="150" />
      <h2>{nome}</h2>
      <p>{email}</p>
    </div>
  );
}

export default Perfil;