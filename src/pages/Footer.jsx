import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, WhatsApp, X } from '../assets/Index'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo-section">
                    <div className="footer-logo">
                        <h1>Logo</h1>
                    </div>
                    <div className="copyright">
                       <p>@2025 copyright</p>
                    </div>
                </div>
                <div className="footer-socials">
                    <div className="socials">
                        <Link to={""}>
                            <img src={Instagram} alt="" />
                        </Link>
                        <Link to={""}>
                            <img src={X} alt="" />
                        </Link>
                        <Link to={""}>
                            <img src={WhatsApp} alt="" />
                        </Link>
                    </div>
                    <div className="credits">
                       <p>Built and designed by deTechBishop</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}