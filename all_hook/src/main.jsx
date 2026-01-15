import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UseContextHook from './All_hooks/UseContextExample/UseContextHook.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseContextHook>
    <App />
    </UseContextHook>
  </StrictMode>,
)
