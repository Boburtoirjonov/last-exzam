import { useState } from 'react'
import './App.css'
import { Drink } from './Components/Drink'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Drink/>
    </>
  )
}

export default App
