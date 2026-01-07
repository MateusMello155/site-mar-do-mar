import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// Se a página abrir com #contact (ex.: http://localhost:4321/#contact),
// substituímos o hash por '/' para mostrar o menu inicial (Home) sem reload.
if (window.location.hash === '#contact') {
  window.history.replaceState(null, '', '/')
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
