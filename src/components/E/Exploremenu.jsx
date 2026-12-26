import React from 'react'
import { menu_list } from '../../assets/food del assets (1)/frontend_assets/assets'
import "./Exploremenu.css"

const Exploremenu = ({Category,setCategory}) => {
  return (
    <section className='container section' id='explore-menu'>
        <div className="section-head">
            <h2>Explore our menu</h2>
            <p>Pick a category to see its dishes. Tap it again to see everything.</p>
        </div>
        <div className="categories">
            {menu_list.map((item,index)=>{
                return(
                    <button onClick={()=>setCategory(prev=>prev===item.menu_name?"all":item.menu_name)} key={index} className={Category===item.menu_name?"category active":"category"}>
                        <img src={item.menu_image} alt="" />
                        <span>{item.menu_name}</span>
                    </button>
                )
            })}
        </div>
    </section>
  )
}

export default Exploremenu
