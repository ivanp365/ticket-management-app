import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Tickets from './pages/Tickets'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Login />} />

        <Route
          path='/tickets'
          element={
            <ProtectedRoute>
              <Tickets />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App