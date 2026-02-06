export const Expenses = ({ expenses, onClear }) => {
  return (
    <div>
      <h1>Historial de Movimientos</h1>
      <li>
        {
          expenses.map(e => <li key={e.id}>
            <h1>{e.concept}</h1>
            <div>{e.category}</div>
             <div>
               <h2>{e.concept}</h2>
               <p>{e.date}</p>
             </div>
             <div>
               <h1>{e.amount}</h1>
             </div>
          </li>)
        }      
      </li>
      <button onClick={onClear}>Borra gastos</button>
    </div>
  );
};
