import React, { useState } from 'react'
import '../App.css'
import Button from '../components/Button'
import FAQs from './FAQs'
import Footer from './Footer'
import { House } from '../assets/Index'
import { Link } from 'react-router-dom'


function Onboarding(){
    return ( 
    <>
        <div class="landing">
            <div class="hero-section">
                <div className="headline-info">
                    <p class="badge">Your Trusted Agents</p>
                    <div class="headline">
                        <h1>Own Your Next <span>Landed Property</span> with <span>Confidence</span></h1>
                        <p>Explore premium landed properties seamlessly - trusted agents, secure listings, seamless experience</p>
                        <Link to={"/listings"}>
                            <Button>
                                Browse Listings
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M5 10h10M10 5l5 5-5 5" stroke="#ffd54f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </Button>
                        </Link>
                    </div>
                </div>
                <img src={House} loading='lazy' alt="House Image"/>
            </div>
            <FAQs/>
            <Footer/>
        </div>
    </>
    )
}

export default Onboarding