import React, { useContext } from 'react'
import { Context } from '../context/StoreContext'
import Fooditem from '../fooditem/Fooditem'
import "./Fooddisplay.css"


const Fooddisplay = ({Category}) => {

    const {food_list}=useContext(Context)
    const dishes = food_list.filter((item) => Category==="all" || Category===item.category)

  return (
    <section className='container section' id='food-display'>
      <div className="section-head food-head">
        <h2>{Category === "all" ? "Top dishes near you" : Category}</h2>
        <p>{dishes.length} {dishes.length === 1 ? "dish" : "dishes"}</p>
      </div>
      <div className="food-grid">
      {dishes.map((item)=>(
            <Fooditem key={item._id} id={item._id} name={item.name}  price={item.price}  img={item.image} description={item.description}/>
      ))}
      </div>
    </section>
  )
}

export default Fooddisplay
