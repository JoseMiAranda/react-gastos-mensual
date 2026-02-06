export const Expenses = ({ expenses, onClear }) => {
  return (
    <div className="expense-list">
      <h1>Historial de Movimientos</h1>
      {expenses.map(({ id, category, concept, date, amount }) => (
        <li key={id}>
          <h1>{concept}</h1>
          <div>
            {" "}
            {(category == "comida" && "🍔") ||
              (category == "salud" && "💊") ||
              (category == "ocio" && "🎬") ||
              (category == "transporte" && "🚗")}
          </div>
          <div>
            <h2>{concept}</h2>
            <p>{date}</p>
          </div>
          <div>
            <h1>{amount}</h1>
          </div>
        </li>
      ))}
      {
        expenses.length !== 0 && (<button onClick={onClear}>Borra gastos</button>)
      }
    </div>
  );
};
