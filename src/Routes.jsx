import React from 'react'
import Navbar from './components/Navbar'
import Onboarding from './pages/Onboarding'
import PropDetails from './pages/PropDetails'
import Listings from './pages/ListedPropPage'
import { Routes, Route } from 'react-router-dom'

export default function AppRoutes(){
    return (
        <Routes>
            <Route path='/' elements={<Navbar />}>
                <Route exact path='/' element={<Onboarding />} />
            </Route>
            <Route path='/listings' element={<Listings />} />
            <Route path='/details' element={<PropDetails />} />
            <Route path='*' element={<PropDetails />} />
        </Routes>
    )
}