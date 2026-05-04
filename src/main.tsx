import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import AppTest from './AppTest.tsx'
import Forms from './Forms.tsx'
import HookForm from './HookForm.tsx'
import YupForm from './YupForm.tsx'
import { Provider } from 'react-redux'
import store from "./reduxStore.ts"
import ProductDetails from './ProductDetails.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <ProductDetails/>
    
    </Provider>
  </StrictMode>,
)
