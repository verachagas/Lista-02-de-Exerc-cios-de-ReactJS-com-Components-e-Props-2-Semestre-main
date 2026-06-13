function Menu({ itens }) {
  return (
    <nav>
      <ul>
        {itens.map((item, index) => (
          <li key={index}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Menu;