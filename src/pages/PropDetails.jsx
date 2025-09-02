import React from 'react';
import Card from '../components/Card';

const cardData = [
    {
        name: "New Heaven Estate",
        details: {
            description: "Property Details",
            price: "N0.00",
        },
        info: `
        Explore premium properties seamlessly - 
        trusted agents, secure listing, seamless experience.
        Explore premium properties seamlessly - 
        trusted agents, secure listing, seamless experience.
        Explore premium properties seamlessly - 
        trusted agents, secure listing, seamless experience.
        `
    },
];

function createCard(card) {
    return <div className="prop-listing">
        <Card 
        name={card.name} 
        description={card.details.description} 
        price={card.details.price}
        info={card.info}
        />
    </div> 
    }

    
    export default function PropDetails() {
        return (
            <div className="property-details-container">
                {cardData.map(createCard)}
        </div>
    )
}