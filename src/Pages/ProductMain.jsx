import React, { useState,useEffect } from 'react'

import './ProductScreen.css'
import Navbar from '../Components/Navbar'
import ProductCard from '../Components/ProductCard'

function ProductScreen() {
     const [productList, SetProduct] = useState([])
    const getProductData=async()=>{

    const res=await fetch(`https://fakestoreapi.com/products`)
    const data=await res.json()

    SetProduct(data)
  }
  useEffect(()=>{
    getProductData()
  },[])
  return (
    // <div>ProductScreen {id}</div>
    <>
        <div className="navigation">
                <Navbar/>
              </div>
              <div className="body product-screen">
               {
                productList.map(item=><ProductCard title={item.title} price={item.price} image={item.image} id={item.id} description={item.description} />)
               }
              </div>
    </>
  )
}

export default ProductScreen