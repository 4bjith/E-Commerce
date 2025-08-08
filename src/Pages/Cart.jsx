import { useContext, useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Navbar from "../Components/Navbar"
import './Cart.css'
import CartCard from "../Components/CartCard"
import { CartContext } from "../CartProvider"

export default function Cart(){

    const [cart,SetCart]=useContext(CartContext)
    
    return(
      <div className="cart-body">
        <div className="headder">
            <Navbar/>
        </div>
        <div className="cart-area">
            <div className="cart-products">
                {
                    cart.map(item=><CartCard image={item.image} title={item.title} price={item.price} />)
                }
              
                 <div className="footer">
                     <form action="#">
                         <input type="submit" value="PLACE ORDER" className="submit" />
                     </form>
                 </div>
            </div>
            <div className="cart-price-section">
                <table className="pricelist">
                        <th className='table-heading' colSpan={2}>
                            <td>PRICE DETAILS</td>
                        </th>
                        <tr>
                            <td className="cell1">PRICE</td>
                            <td className="cell2">
                            
                            Rs.{parseFloat(cart.reduce((prev,curr)=>{
                                return prev+curr.price
                            },0)*87.73).toFixed(2)}
                            
                            </td>
                        </tr>
                        <tr>
                            <td className="cell1">DISCOUNT</td>
                            <td className="cell2">
                                {parseFloat(cart.reduce((prev,curr)=>{
                                return prev+curr.price
                            },0)*87.73).toFixed(2)*20/100
                                }</td>
                        </tr>
                        <tr>
                            <td className="cell1">COUPSNS</td>
                            <td className="cell2">0000</td>
                        </tr>
                        <tr>
                            <td className="cell1">DELIVERY CHARGE</td>
                            <td className="cell2">0000</td>
                        </tr>
                        <tr className="total">
                            <td className="cell1">TOTAL AMOUNT</td>
                            <td className="cell2">0000</td>
                        </tr>
                </table>
            </div>
        </div>
      </div>
    )
}