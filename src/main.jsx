import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductScreen from './Pages/ProductScreen.jsx'
import Cart from './Pages/Cart.jsx'
import { CartProvider } from './CartProvider.jsx'
import ProductMain from './Pages/ProductMain.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <CartProvider>
      <BrowserRouter>
    <Routes>

      <Route path='/' element={<App/>} />
      <Route path='/home' element={<App/>}/>
      <Route path='product/:id' element={<ProductScreen/>} />
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/product' element={<ProductMain/>}/>
    </Routes>
    
    </BrowserRouter>
  </CartProvider>
  </StrictMode>,
)
