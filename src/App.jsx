import { useState } from 'react'
import RegistrationForm from './RegistrationForm'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RegistrationForm>
      </RegistrationForm>
    </>
  )
}

export default App
