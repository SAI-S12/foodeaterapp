import React, { useContext } from 'react'
import "./Fooditem.css"
import { assets } from '../../assets/food del assets (1)/frontend_assets/assets'
import { Context } from '../context/StoreContext'

const Fooditem = ({id,price,description,name,img}) => {

    const{cartItems,addProduct,removeProduct}=useContext(Context)

  return (
    <div className='food-card'>
        <div className="food-media">
            <img src={img} alt={name} loading="lazy" />
            {!cartItems[id]
            ?
            <button className='food-add' aria-label={`Add ${name} to cart`} onClick={()=>addProduct(id)}>+</button>:
            <div className='counter'>
                  <button aria-label="Remove one" onClick={()=>removeProduct(id)}>−</button>
                  <span>{cartItems[id]}</span>
                  <button aria-label="Add one" onClick={()=>addProduct(id)}>+</button>
            </div> }
        </div>
        <div className="food-info">
            <div className="food-title">
                <p>{name}</p>
                <img src={assets.rating_starts} alt="Rated 4 stars" />
            </div>
            <p className="food-desc">{description}</p>
            <p className="food-price">${price}</p>
        </div>
    </div>
  )
}

export default Fooditem
