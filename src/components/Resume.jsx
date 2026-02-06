export const Resume = ({ total }) => {
  return (
    <div className={"summary-card " + total > 500 ? "danger" : "safe"}>
      <h2>Total Gastado</h2>
      <div>
        {total}
      </div>
      {
        (total < 500 && <p>Estás en el presupuesto</p>) ||
         <p>¡Cuidado con los gastos!</p>
      }
    </div>
  )
}
