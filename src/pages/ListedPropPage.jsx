import React from 'react'
import FilterBox from '../components/FilterBox'
import Card from '../components/Card'

const cardData = [
    {
        name: "New Heaven Estate",
        details: {
            description: "Property Details",
            price: "N0.00",
        },
    },
    {
        name: "New Heaven Estate",
        details: {
            description: "Property Details",
            price: "N0.00",
        },
    },
    {
        name: "New Heaven Estate",
        details: {
            description: "Property Details",
            price: "N0.00",
        },
    },
];

function createCard(card) {
    return <div className="prop-listing">
        <Card 
        name={card.name} 
        description={card.details.description} 
        price={card.details.price}
        />
    </div> 
    }

export default function Listings() {
    return <div className="listings-container">
        <FilterBox />
        {cardData.map(createCard)}
    </div>
}