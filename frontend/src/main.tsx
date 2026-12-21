import '@fontsource-variable/baloo-bhaijaan-2/wght.css'
import '@fontsource-variable/rubik/wght.css'
import './styles/base.css'
import './styles/landing.css'
import './styles/registration.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { captureSource } from './data/source'

captureSource()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
