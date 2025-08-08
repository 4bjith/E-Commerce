import React,{useState,useRef} from 'react';
import './Navbar.css'
import { Link } from 'react-router-dom';

import cart_image from "../image/shoppingCart.png"

export default function Navbar({id}){

      const [isActive, setIsActive] = useState(false);
    
    const handleToggle = () => {
        setIsActive(!isActive);
    };

    return(
        <div className="navi">
            <nav className="navbar">
            <div className="navbar-container">
                    <a href="index.html" class="navbar-logo">E-BUY</a>
                     <form className='search'>
                  <input type="search" name="Search" id="search" placeholder='Search for product....' />
                </form>
                <button className={`navbar-toggle ${isActive?'active':''} `} onClick={()=>handleToggle()}>
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </button>
               
             <ul className={`navbar-menu ${isActive?'active':''} `}>
               <Link to={`/home`}><li><a href="">Home</a></li></Link>
              <Link to={`/product`}><li><a href="#">Products</a></li></Link>
               <li><a href="#">Services</a></li>
               <li><a href="#">Contact</a></li>
               <li>
                  <Link to={'/cart'}>
                  <a href="">
                   <img src={cart_image} />
                  </a></Link>
                </li>
             </ul>
          </div>
        </nav>
    </div>
    )
}