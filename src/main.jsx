import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ProductCard from './Class/Ternary_Operator/product_card'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductCard />
  </StrictMode>
)