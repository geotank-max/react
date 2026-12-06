import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TeamDirectory from './Class/Arrow/TeamDirectory'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TeamDirectory />
  </StrictMode>,
)