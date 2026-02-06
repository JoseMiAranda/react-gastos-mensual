import { useEffect, useState } from 'react'
import './App.css'
import { initialExpenses } from './data/expenses';
import { Expenses } from './components/Expenses';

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

  useEffect(() => {
    console.log('data' , expenses);
    setExpensesToLocalStorage(expenses);
  });

  return (
    <>
      <Expenses expenses={expenses} />
    </>
  )
}

export default App
