function TabelaSimples({ dados }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Idade</th>
        </tr>
      </thead>

      <tbody>
        {dados.map((item, index) => (
          <tr key={index}>
            <td>{item.nome}</td>
            <td>{item.idade}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TabelaSimples;