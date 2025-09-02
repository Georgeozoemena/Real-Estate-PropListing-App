import React, { useState } from 'react'
import '../assets/styles/components/Navbar.css'
import { Menu } from '../assets/Index'
import PopUp from './overlays/PopUp';


export default function Navbar(){
    const [showPopup, setShowPopup] = useState(false);

    return (
        <>
            <div className="nav-bar">
                <div className="nav-bar-content">
                    <div className="navbar-logo-section">
                        <div className="navbar-logo">
                            <h2>Logo</h2>
                        </div>
                    </div>
                    <div className="menu">
                        <div className="hamburger-menu" onClick={()=> setShowPopup(true)}>
                            <img src={Menu} loading='lazy' />
                        </div>
                    </div>
                </div>
            </div>
            <PopUp show={showPopup} onClose={()=> setShowPopup(false)}>
                <div className="close-popup">Close</div>
                <div className="popup-component-container">
                    Card
                </div>
            </PopUp>
        </>
    )
}