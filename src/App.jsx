import { useEffect, useRef, useState } from 'react'
import './App.css'
import { initialExpenses } from './data/expenses';
import { Expenses } from './components/Expenses';
import { Form } from './components/Form';
import { Resume } from './components/Resume';

const getExpenses = () => {
  const localExpenses = JSON.parse(localStorage.getItem('expenses') ?? '[]');
  console.log(localExpenses);
  if(localExpenses.length !== 0) return localExpenses;
  return initialExpenses;
}

const setExpensesToLocalStorage = (expenses) => {
  localStorage.setItem('expenses', JSON.stringify(expenses));
} 

function App() {
  const [expenses, setExpenses] = useState(getExpenses());

  useEffect(() => {
    setExpensesToLocalStorage(expenses);
  }, [expenses]);

  const handleCreateExpense = (expense) => {
    const now = new Date();
    
    expense['id'] = now.getTime();

    expense.concept = expense.concept.trim();

    // Añadir date
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const date = `${year}-${month}-${day}`;
    expense['date'] = date;

    const newExpenses = [expense, ...expenses]; 

    setExpenses(newExpenses);
    // setExpensesToLocalStorage(newExpenses);
  }

  const handleOnClear = () => {
    console.log('elimando datos');
    setExpenses([]);
    // setExpensesToLocalStorage([]);
  }

  const total = expenses.map(expense => Number(expense.amount)).reduce((acc, value) => acc = acc + value, 0);

  return (
    <main>
      <Resume total={total}/>
      <Expenses expenses={expenses} onClear={handleOnClear}/>
      <Form onAddExpense={handleCreateExpense}/>
    </main>
  )
}

export default App
