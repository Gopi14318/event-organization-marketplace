import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' 
import './style.css' // 👈 Mana kotha style.css ni ikkada import chestunnam
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)