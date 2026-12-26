import React, { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import "./Cart.css"
import { Context } from '../../components/context/StoreContext'

const Cart = () => {

  const { cartItems, food_list, addProduct, removeProduct } = useContext(Context)
  const items = food_list.filter((item) => cartItems[item._id] > 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * cartItems[item._id], 0)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className='container cart-page'>
      <div className="section-head">
        <h2>Your cart</h2>
        <p>{items.length ? `${items.length} ${items.length === 1 ? "dish" : "dishes"} ready to order` : "Nothing here yet"}</p>
      </div>
      {items.length === 0 ? (
        <div className="empty">
          <h3>Your cart is empty</h3>
          <p>Add a few dishes from the menu and they will show up here.</p>
          <Link to="/" className="btn">Browse the menu</Link>
        </div>
      ) : (
      <div className='cart-layout'>
        <div className="cart-list">
        {items.map((item) => (
              <div className="cart-row" key={item._id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <p className="cart-name">{item.name}</p>
                    <p className='muted'>${item.price} each</p>
                  </div>
                  <div className="qty">
                    <button aria-label="Remove one" onClick={() => removeProduct(item._id)}>−</button>
                    <span>{cartItems[item._id]}</span>
                    <button aria-label="Add one" onClick={() => addProduct(item._id)}>+</button>
                  </div>
                  <p className='cart-total'>${item.price * cartItems[item._id]}</p>
              </div>
        ))}
        </div>
        <aside className="cart-summary">
          <h3>Bill details</h3>
          <div className="bill-row"><span>Item total</span><span>${subtotal}</span></div>
          <div className="bill-row bill-total"><span>To pay</span><span>${subtotal}</span></div>
          <button className="btn btn-block">Proceed to checkout</button>
        </aside>
      </div>
      )}
    </div>
  )
}

export default Cart
