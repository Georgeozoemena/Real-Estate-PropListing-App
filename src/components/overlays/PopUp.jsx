import React, { useState } from 'react'
import '../../assets/styles/components/PopUp.css';
import Button from '../Button';

export default function PopUp({children, show, onClose}){
    if (!show) return null;

    return (
        <div className="popup-overlay">
            <div className="pop-content">
                <div className="close-btn" onClick={onClose}>
                    {children}
                </div>
            </div>
        </div>
    )
}