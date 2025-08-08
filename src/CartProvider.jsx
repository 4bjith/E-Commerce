import { createContext, useState } from "react";


export const CartContext=createContext([])



export function CartProvider(props){

    const [cart,SetCart]=useState([])

    return<CartContext.Provider value={[cart,SetCart]}>
        {props.children}
    </CartContext.Provider>
}