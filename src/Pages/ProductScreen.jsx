import React, { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './ProductScreen.css'
import Navbar from '../Components/Navbar'

function ProductScreen() {
    const {id}=useParams()
     const [productList, SetProduct] = useState({})
    const getProductData=async()=>{

    const res=await fetch(`https://fakestoreapi.com/products/${id}`)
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
                <div className="hero">
                    <div className="product-image">
                        <img src={productList.image} alt="" />
                    </div>
                    <div className="details">
                        <h2 id="name">{productList.title}</h2>
                        <h3 id='price' >Rs. {parseFloat(productList.price*87.73).toFixed(2)}</h3>
                        <p id='dicp'>{productList.description}</p>
                        <p id='cat'>{productList.category}</p>
                        <button id='button1'>BUY</button>
                    </div>
                </div>
              </div>
    </>
  )
}

export default ProductScreen