import React from 'react';
import '../assets/styles/components/Button.css';

export default function Button({children, type, disabled, onClick}){
    return(
        <button type={type} onClick={onClick}>{children}</button>
    )
}