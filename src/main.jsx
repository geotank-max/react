import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Destructuring from './Class/Destructuring/destructuring_array'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Destructuring />
  </StrictMode>,
)