import './App.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import SignUp from './components/SignUp';

function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Главная страница</h1>} />
      <Route path="/about" element={<h1>О нас</h1>} />
      <Route path="/signup" element={<SignUp/>} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)

export default App