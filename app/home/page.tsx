"use client"
import React from 'react'
import Hero from '../components/Hero'
import Banner from '../components/Banner'



const page = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <Hero />
      <h1>Welcome to the Home Page</h1>
      <div className='grid grid-cols-1 items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-8'>
        <Banner title="Summer Collection" subtitle="Discover our new summer arrivals" image="/path/to/summer-collection.jpg" />
        <Banner title="Winter Sale" subtitle="Up to 50% off on winter gear" image="/path/to/winter-sale.jpg" />
        <Banner title="New Arrivals" subtitle="Check out the latest trends" image="/path/to/new-arrivals.jpg" />

      </div>
    </div>
  )
}

export default page
