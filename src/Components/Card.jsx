import { Link } from 'react-router-dom'
import './Card.css'


export default function Card({image,title,price,id,description,addToCart}){



    return(
        <div className="card-box">
            <Link to={`/product/${id}`}>
            <div className="image">
                <a href="#">
                <img src={image} alt="image" height={100} width={100}/>
            </a>
            </div></Link>
            <h3 className="product-name">{title}</h3>
            <p id='price'>Rs.{parseFloat(price*87.73).toFixed(2)}</p>
            <p id='detail'>{description}</p>
            <div className="buttons">
                
                <Link to={`/product/${id}`}><button>View Product</button></Link>
                <button onClick={()=>addToCart({image,title,price,id,description})}>Buy</button>
            </div>
            
        </div>
    )
}
