import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './components/Login.jsx'
import Nav from './components/Nav.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Nav />
    <Routes>
      <Route path='/' element={<App />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  </BrowserRouter>
)
