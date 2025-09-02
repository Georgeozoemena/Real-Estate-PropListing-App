import React from 'react'
import Button from './Button'
import { House, Inspection } from '../assets/Index'
import '../assets/styles/components/Card.css';
import { Link } from 'react-router-dom';


export default function Card(props){
    return (
        <div className="card-container">
            <div className="card-content">
                <div className="card-img">
                    <img src={House} loading='lazy' alt="" />
                </div>
                <div className="card-details">
                    <div className="card-description">
                        <h2>{props.name}</h2>
                        <p>{props.description}</p>
                        <h3>{props.price}</h3>
                    </div>
                    <div className="card-info">
                        <p>{props.info}</p>
                    </div>
                    <div className="prop-card-cta-btns">
                        <Link to={"/details"}>
                            <Button className="details-btn">
                                View Details
                                <img src={Inspection} alt="" />
                            </Button>
                        </Link>
                        <Button>
                            Book Inspection
                            <img src={Inspection} alt="" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}