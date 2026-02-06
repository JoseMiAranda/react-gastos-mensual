export const Expenses = ({expenses, onClear}) => {
  return (
    <div>
      <h1>Historial de Movimientos</h1>
      <ul>
        {...expenses.map((expense) => {
          <li key={expense.id}>
            <h1>{expense.concept}</h1>
            {/* <div>{expense.category}</div>
              <div>
                <h2>{expense.concept}</h2>
                <p>{expense.date}</p>
              </div>
              <div>
                <h1>{expense.amount}</h1>
              </div> */}
          </li>;
        })}
      </ul>
      <button onClick={onClear}>Borra gastos</button>
    </div>
  );
};
