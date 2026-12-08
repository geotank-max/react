import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Object from './Class/Destructuring/object'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Object />
  </StrictMode>,
)