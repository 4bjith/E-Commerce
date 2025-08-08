import { useContext, useEffect, useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Card from './Components/Card'
import { CartContext } from './CartProvider'

function App() {
   const [cart,SetCart]=useContext(CartContext)

  const [productList, SetProduct] = useState([])


  
  const addToCart=(item)=>{
    SetCart(prev=>[...prev,item])
  }


  const getProductData=async()=>{

    const res=await fetch('https://fakestoreapi.com/products')
    const data=await res.json()

    SetProduct(data)
  }




  useEffect(()=>{
    getProductData()
  },[])

  return (
    <>
      <div className="navi">
        <Navbar/>
      </div>
      <div className="body">
        <h2 className='product-title'>New products</h2>
        <div className="products-area">
       {
        productList.map(item=><Card addToCart={addToCart} title={item.title} price={item.price} image={item.image} id={item.id} description={item.description}/>)
       }
        </div>
      </div>
    </>
  )
}

export default App
