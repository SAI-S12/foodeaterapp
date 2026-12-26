import React from 'react'
import "./Footer.css"
import { FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='footer' id="foot">
      <div className="container">
        <div className="footer-cta">
          <div>
            <h3>Hungry? We&apos;ve got you.</h3>
            <p>Hot, fresh meals delivered to your door.</p>
          </div>
          <a href="#explore-menu" className="btn">Order now</a>
        </div>

        <div className="footer-grid">
            <div className="footer-brand">
                <span className="brand">fence<span>House</span></span>
                <p>Fresh, tasty meals from the kitchen to your door. Order in minutes and enjoy every bite.</p>
                 <div className="socials">
                    <span aria-label="Facebook"><FaFacebookF /></span>
                    <span aria-label="Twitter"><FaTwitter /></span>
                    <span aria-label="LinkedIn"><FaLinkedinIn /></span>
                 </div>
            </div>
            <div>
                <h4>Company</h4>
                <ul className="footer-links">
                    <li><a href="#header">Home</a></li>
                    <li><a href="#explore-menu">Menu</a></li>
                    <li><a href="#app12">Mobile app</a></li>
                    <li>Delivery</li>
                </ul>
            </div>
            <div>
              <h4>Get in touch</h4>
              <ul className="footer-contact">
                <li>
                  <span className="contact-icon"><FiPhone /></span>
                  <div><small>Call us</small><span>+91923567325</span></div>
                </li>
                <li>
                  <span className="contact-icon"><FiMail /></span>
                  <div><small>Email</small><span>contact@fencehouse.com</span></div>
                </li>
              </ul>
            </div>
        </div>

        <div className='footer-bottom'>
          <p>© 2024 fencehouse.com · All rights reserved</p>
          <div className="footer-legal">
            <span>Privacy policy</span>
            <span>Terms of use</span>
            <a href="#header" className="to-top">Back to top <FiArrowUpRight /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
