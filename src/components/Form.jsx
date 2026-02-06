import React from 'react'
import { useForm } from 'react-hook-form'

export const Form = ({ onAddExpense }) => {

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    onAddExpense(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Añadir Nuevo Gasto</h3>
      <div>
        <label htmlFor="">Concepto</label>
        <input type='text' {...register('concept', {
          required: 'El concepto es requerido',
          minLength: {
            value: 3,
            message: 'Debe contener al menos 3 carácteres'
          }
        })}/>
        { errors.concept && <p>{ errors.concept?.message }</p> }
      </div>
      <div>
        <label htmlFor="">Cantidad</label>
        <input type="numder" {...register('amount', {
          required: 'La cantidad es requerida',
          // TODO 2 decimales
        })}/>
        { errors.amount && <p>{ errors.amount?.message }</p> }
      </div>
      <div>
        <label htmlFor="">Categoria</label>
        <select {...register('category')}>
          <option value="comida">Comida</option>
          <option value="ocio">Ocio</option>
          <option value="salud">Salud</option>
          <option value="transporte">Transporte</option>
        </select>
      </div>
      <button type='submit'>➕ Añadir Gasto</button>
    </form>
  )
}
