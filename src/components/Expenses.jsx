export const Expenses = ({ expenses, onClear }) => {
  return (
    <div>
      <h1>Historial de Movimientos</h1>
      <li>
        {
          expenses.map(({id, category, concept, date, amount}) => <li key={id}>
            <h1>{concept}</h1>
            <div>{category}</div>
             <div>
               <h2>{concept}</h2>
               <p>{date}</p>
             </div>
             <div>
               <h1>{amount}</h1>
             </div>
          </li>)
        }      
      </li>
      <button onClick={onClear}>Borra gastos</button>
    </div>
  );
};
