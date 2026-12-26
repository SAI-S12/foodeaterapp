import React, { useState } from 'react'
import "./Loginpage.css"
import { RxCross1 } from "react-icons/rx";

const Loginpage = ({ setShowLogin }) => {
    const [Cstate, setcState] = useState("Login")
    const isSignUp = Cstate === "Sign up"
    return (
        <div className='overlay' onClick={() => setShowLogin(false)}>
            <form action=" " className="login-pop" onClick={(e) => e.stopPropagation()}>
                <div className="login-head">
                    <div>
                        <h2>{isSignUp ? "Create account" : "Welcome back"}</h2>
                        <p className="muted">{isSignUp ? "Sign up to start ordering." : "Login to order your favourites."}</p>
                    </div>
                    <button type="button" className="icon-btn" aria-label="Close" onClick={() => setShowLogin(false)}><RxCross1 /></button>
                </div>
                <div className="login-fields">
                    {isSignUp ? <input className="input" type="text" placeholder='Your name' /> : null}
                    <input className="input" type="text" placeholder='Your email' />
                    <input className="input" type="password" placeholder="Password" />
                </div>
                <button className="btn btn-block">{isSignUp ? "Create account" : "Login"}</button>
                <label className="terms">
                    <input type="checkbox" />
                    <span>By continuing, I agree to the terms of use &amp; privacy policy.</span>
                </label>
                {isSignUp
                    ? <p className='switch'>Already have an account? <span onClick={()=>setcState("Login")}>Login here</span></p>
                    : <p className='switch'>New to fenceHouse? <span onClick={()=>setcState("Sign up")}>Create an account</span></p>}
            </form>
        </div>
    )
}

export default Loginpage
