import React from 'react'
import "./AppDownload.css"
import { assets } from '../../assets/food del assets (1)/frontend_assets/assets'


const AppDownload = () => {
  return (
    <section className='container section' id="app12">
      <div className="app-banner">
        <div>
          <p className="app-eyebrow">For a better experience</p>
          <h2>Download the <span className="brand">fence<span>House</span></span> app</h2>
          <p className="app-text">Track your order live, reorder favourites in one tap and get app-only deals.</p>
        </div>
        <div className="apps">
          <img src={assets.play_store} alt="Get it on Google Play" />
          <img src={assets.app_store} alt="Download on the App Store" />
        </div>
      </div>
    </section>
  )
}

export default AppDownload
