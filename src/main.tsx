import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import AppTest from './AppTest.tsx'
import Forms from './Forms.tsx'
import HookForm from './HookForm.tsx'
import YupForm from './YupForm.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <YupForm/>
    
  </StrictMode>,
)
