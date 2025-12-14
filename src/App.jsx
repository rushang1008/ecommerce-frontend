import { supabase } from './supabase'
import { useState } from 'react'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const signup = async () => {
    await supabase.auth.signUp({ email, password })
    alert('Check your email')
  }

  return (
    <div>
      <h1>E-Commerce App</h1>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={signup}>Signup</button>
    </div>
  )
}

export default App
