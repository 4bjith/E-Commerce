


export default function ProductCard({image,price,title,description,category,id}){


    return(
        <div className="hero">
                    <div className="product-image">
                        <img src={image} alt="" />
                    </div>
                    <div className="details">
                        <h2 id="name">{title}</h2>
                        <h3 id='price' >Rs. {parseFloat(price*87.73).toFixed(2)}</h3>
                        <p id='dicp'>{description}</p>
                        <p id='cat'>{category}</p>
                        <button id='button1'>BUY</button>
                    </div>
                </div>
    )
}