export const Expenses = ({expenses, onClear}) => {
  return (
    <div>
      <h1>Historial de Movimientos</h1>
      <button onClick={onClear}>Borra gastos</button>
    </div>
  );
};

      // <ul>
      //   {...expenses.map((id, concept, date) => {
      //     <li key={id}>
      //       <h1>{concept}</h1>
      //       {/* <div>{expense.category}</div>
      //         <div>
      //           <h2>{expense.concept}</h2>
      //           <p>{expense.date}</p>
      //         </div>
      //         <div>
      //           <h1>{expense.amount}</h1>
      //         </div> */}
      //     </li>;
      //   })}
      // </ul>