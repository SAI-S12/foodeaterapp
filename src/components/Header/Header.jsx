import React from 'react'
import "./Heade.css"

const Header = () => {
  return (
   <section className="container hero-wrap" id="header">
     <div className='hero'>
        <div className="hero-content">
            <span className="hero-chip">Hot &amp; fresh · Delivered fast</span>
            <h1>Order your favourite food here</h1>
            <p>Choose from a menu full of delicious dishes, made with the finest ingredients and delivered to your door.</p>
            <a href="#explore-menu" className="btn btn-white">View menu</a>
        </div>
    </div>
   </section>
  )
}

export default Header
