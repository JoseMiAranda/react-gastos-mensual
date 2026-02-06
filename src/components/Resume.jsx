export const Resume = ({ total }) => {
  return (
    <div className={`summary-card ${total < 500 ? 'safe' : 'danger'}`}>
      <h2>Total Gastado</h2>
      <div className="amount">
        {total <= 0 ? 'No hay gastos todavía' : `${total} €`}
      </div>
      {
        (total < 500 && <p>✅ Estás en el presupuesto</p>) ||
         <p>⚠️ ¡Cuidado con los gastos!</p>
      }
    </div>
  )
}
