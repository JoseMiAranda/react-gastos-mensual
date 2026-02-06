import { useEffect, useState } from 'react'
import './App.css'
import { initialExpenses } from './data/expenses';
import { Expenses } from './components/Expenses';
import { Form } from './components/Form';
import { Resume } from './components/Resume';

const getExpenses = () => {
  const localExpenses = JSON.parse(localStorage.getItem('expenses') ?? '[]');
  if(localExpenses.lenght) return localExpenses;
  return initialExpenses;
}

const setExpensesToLocalStorage = (expenses) => {
  localStorage.setItem('expenses', JSON.stringify(expenses));
} 

function App() {
  const [expenses, setExpenses] = useState(getExpenses());

  // const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('data' , expenses);
    setExpensesToLocalStorage(expenses);
  }, [expenses]);

  // const handleCreateExpense = (expense) => {
  //   const now = new Date();
    
  //   expense['id'] = now.getTime();

  //   // Añadir date
  //   const year = now.getFullYear();
  //   const month = (now.getMonth() + 1).toString().padStart(2, '0');
  //   const day = now.getDate().toString().padStart(2, '0');
  //   const date = `${year}-${month}-${day}`;
  //   expense['date'] = date;

  //   setExpenses([expense, ...expenses]);
  // }

  const handleOnClear = () => {
    setExpenses([]);
  }

  const total = expenses.map(expense => expense.amount).reduce((acc, value) => acc = acc + value, 0);

  return (
    <>
      <Resume total={total}/>
      {/* <Form onAddExpense={handleCreateExpense}/>
       */}
       <Expenses expenses={expenses} onClear={handleOnClear}/>
    </>
  )
}

export default App
