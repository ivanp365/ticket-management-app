import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await api.post('/auth/login', {
        email,
        password
      })

      const token = response.data.data.token
       localStorage.setItem('token', token)

      navigate('/tickets')

    } catch (error) {
      alert('Credenciales incorrectas')
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type='email'
          placeholder='Email'
          value={email}
           />

        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type='submit'>Ingresar</button>
      </form>
    </div>
  )
}

export default Login