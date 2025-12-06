import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    fetch(`${apiUrl}/api/transactions`)
      .then(response => response.json())
      .then(data => setTransactions(data))
      .catch(error => console.error('Error fetching data:', error))
  }, [])

  return (
    <>
      <h1>MyAccountBook</h1>
      <div className="card">
        <h2>Transactions</h2>
        <ul>
          {transactions.map(transaction => (
            <li key={transaction.id}>
              {transaction.description}: ${transaction.amount}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
