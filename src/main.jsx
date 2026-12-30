import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Project/FlashCard/index.css'
import App from './Project/FlashCard/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

