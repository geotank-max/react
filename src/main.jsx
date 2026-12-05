import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Beginner from './Beginner.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Beginner />
  </StrictMode>,
)
