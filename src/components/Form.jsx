import React from 'react'
import { useForm } from 'react-hook-form'
import { Buton } from './ui/Buton';

export const Form = ({ onAddExpense }) => {

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    onAddExpense(data);
  }

  return (
    <form className='expense-form' onSubmit={handleSubmit(onSubmit)}>
      <h3>Añadir Nuevo Gasto</h3>
      <div className='form-group'>
        <label htmlFor="">Concepto</label>
        <input type='text' {...register('concept', {
          required: 'El concepto es requerido',
          validate: {
            minLength: (value) => {
              return value.trim().length > 2 || 'Debe contener al menos 3 carácteres';
            }
          }
          // minLength: {
          //   value: 3,
          //   message: 'Debe contener al menos 3 carácteres'
          // }
        })}/>
        { errors.concept && <h3 className='error'>{ errors.concept?.message }</h3> }
      </div>
      <div className='form-group'>
        <label htmlFor="">Cantidad</label>
        <input type="text" {...register('amount', {
          required: 'La cantidad es requerida',
          pattern: {
            value: /^[1-9]+[0-9]*(\.[0-9]{1,2})?$/,
            message: 'Debe cumplir el patron 123.23'
          }
        })}/>
        { errors.amount && <p className='error' >{ errors.amount?.message }</p> }
      </div>
      <div className='form-group'>
        <label htmlFor="">Categoria</label>
        <select {...register('category')}>
          <option value="comida">Comida</option>
          <option value="ocio">Ocio</option>
          <option value="salud">Salud</option>
          <option value="transporte">Transporte</option>
        </select>
      </div>
      <Buton text={"➕ Añadir Gasto"}/>
    </form>
  )
}
