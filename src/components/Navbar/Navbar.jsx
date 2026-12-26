import React, { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MdMenu } from 'react-icons/md';
import { RxCross1 } from "react-icons/rx";
import { HiOutlineHome, HiOutlineShoppingBag, HiOutlineUser } from "react-icons/hi2";
import { IoRestaurantOutline } from "react-icons/io5";
import { Context } from '../context/StoreContext';
import "./Navbar.css"

const links = [
   { key: "home", label: "Home", hash: "#header" },
   { key: "menu", label: "Menu", hash: "#explore-menu" },
   { key: "mobil-app", label: "Mobile app", hash: "#app12" },
   { key: "contact us", label: "Contact us", hash: "#foot" },
]

const Navbar = ({setShowLogin}) => {
   const[menu,setMenu]=useState("home")
   const[vis,setVis]=useState(false)
   const { cartItems } = useContext(Context)
   const location = useLocation()
   const navigate = useNavigate()
   const onCart = location.pathname !== "/"
   const count = Object.values(cartItems).reduce((sum, n) => sum + (n > 0 ? n : 0), 0)

   // Highlight the section on screen as the user scrolls, not just the one last clicked.
   useEffect(() => {
      if (onCart) return
      const sections = [["header", "home"], ["explore-menu", "menu"], ["food-display", "menu"], ["app12", "mobil-app"], ["foot", "contact us"]]
      const onScroll = () => {
         const line = 140
         const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
         let current = "home"
         for (const [id, key] of sections) {
            const el = document.getElementById(id)
            if (el && el.getBoundingClientRect().top <= line) current = key
         }
         setMenu(atBottom ? "contact us" : current)
      }
      onScroll()
      window.addEventListener("scroll", onScroll, { passive: true })
      return () => window.removeEventListener("scroll", onScroll)
   }, [onCart])

   // Section links work from the cart page too: go home first, then scroll.
   const goTo = (e, link) => {
      e.preventDefault()
      setMenu(link.key)
      setVis(false)
      const scroll = () => document.querySelector(link.hash)?.scrollIntoView({ behavior: "smooth" })
      if (onCart) {
         navigate("/")
         setTimeout(scroll, 60)
      } else {
         scroll()
      }
   }

  return (
    <>
    <header className='nav'>
      <div className="container nav-inner">
           <Link to="/" className="brand">fence<span>House</span></Link>
        <nav className="nav-links">
            {links.map((l) => (
               <a key={l.key} href={l.hash} onClick={(e)=>goTo(e, l)} className={!onCart && menu===l.key?"nav-link active":"nav-link"}>{l.label}</a>
            ))}
        </nav>
        <div className="nav-actions">
            <Link to='/cart' className={`icon-btn ${onCart ? "active" : ""}`} aria-label="Cart">
               <HiOutlineShoppingBag />
               {count > 0 && <span className="badge">{count}</span>}
            </Link>
            <button className="btn btn-sm hide-mobile" onClick={()=>setShowLogin(true)}>Sign in</button>
            <button className="icon-btn menu-btn" aria-label="Menu" onClick={()=>(setVis(!vis))}>{vis?<RxCross1 />:<MdMenu />}</button>
        </div>
      </div>
      <div className={`mobile-menu ${vis ? "open" : ""}`}>
         {links.map((l) => (
            <a key={l.key} href={l.hash} onClick={(e)=>goTo(e, l)} className="mobile-link">{l.label}</a>
         ))}
      </div>
    </header>

    <nav className="tabbar" aria-label="Main">
       <a href="#header" onClick={(e)=>goTo(e, links[0])} className={`tab ${!onCart && menu==="home" ? "active" : ""}`}><HiOutlineHome /><span>Home</span></a>
       <a href="#explore-menu" onClick={(e)=>goTo(e, links[1])} className={`tab ${!onCart && menu==="menu" ? "active" : ""}`}><IoRestaurantOutline /><span>Menu</span></a>
       <Link to="/cart" className={`tab ${onCart ? "active" : ""}`}>
          <span className="tab-icon"><HiOutlineShoppingBag />{count > 0 && <span className="badge">{count}</span>}</span>
          <span>Cart</span>
       </Link>
       <button className="tab" onClick={()=>setShowLogin(true)}><HiOutlineUser /><span>Sign in</span></button>
    </nav>
    </>
  )
}

export default Navbar;
