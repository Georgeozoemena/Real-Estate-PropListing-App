import React from 'react'
import Button from './Button'
import { Expand, Location, Naira, Tune } from '../assets/Index'

export default function FilterBox() {
    return (
        <div className="filter-container">
            <div className="filter-content">
                <div className="filter-location">
                    <label htmlFor="">Location</label>
                    <Button>
                        <img src={Location} alt="" />
                        <p>All Locations</p>
                        <img src={Expand} alt="" />
                    </Button>
                </div>
                <div className="price-range">
                    <label htmlFor="">Price Range(N)</label>
                    <Button>
                        <img src={Naira} alt="" />
                        <p>Range</p>
                        <img src={Expand} alt="" />
                    </Button>
                </div>
                <Button className="apply-filter-btn">
                    <p>Apply Filters</p>
                    <img src={Tune} alt="" />
                </Button>
            </div>
        </div>
    )
}