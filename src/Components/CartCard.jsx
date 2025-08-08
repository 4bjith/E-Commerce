import { useState } from 'react'
import './CartCard.css'

export default function CartCard({price,title,image,}){


    return(
        <div className="cartCard-body">
            <div className="img-section">
                    <img src={image} alt='product image' />
                </div>
                <div className="info-section">
                    <h3 id="productName"><a href="#">{title}</a></h3>
                    <h3 id="productPrice">Rs.{parseFloat(price*87.73).toFixed(2)}</h3>
                    <h2 id="status">Out Of Stock</h2>
                    <button>SAVE FOR LATER</button>
                    <button>REMOVE</button>
                </div>
        </div>
    )
}