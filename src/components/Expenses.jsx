import { Buton } from "./ui/Buton";

export const Expenses = ({ expenses, onClear }) => {
  return (
    <div className="expense-list">
      <h3>Historial de Movimientos</h3>
      <ul>
        {expenses.map(({ id, category, concept, date, amount }) => (
          <li className="expense-item" key={id}>
            <div className="expense-icon">
              {" "}
              {(category == "comida" && "🍔") ||
                (category == "salud" && "💊") ||
                (category == "ocio" && "🎬") ||
                (category == "transporte" && "🚗")}
            </div>
            <div className="expense-info">
              <h3 className="concept">{concept}</h3>
              <p className="date">{date}</p>
            </div>
            <div className="expense-amount">
              <h1>- {amount} €</h1>
            </div>
          </li>
        ))}
      </ul>
      {
        expenses.length !== 0 && ( <Buton onClick={onClear} text={"🗑️ Borra gastos"}/>)
      }
    </div>
  );
};
