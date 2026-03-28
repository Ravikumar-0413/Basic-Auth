 import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from './Components/Login.jsx'
import Register from './Components/Register.jsx'
import Dashbord from './Components/Dashbord.jsx' 
import './App.css'
 

function App() {

  const navigate = useNavigate()

  return (
    <div className="app-container">

      {/* <div className="nav-buttons">
        <button onClick={() => navigate('/')}>Login</button>
        <button onClick={() => navigate('/register')}>Register</button>
      </div> */}

      <Routes>
        <Route path="/dashboard" element={<Dashbord />} /> 
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

    </div>
  )
}

export default App