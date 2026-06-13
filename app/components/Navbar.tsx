"use client"
import React from 'react'
import Image from 'next/image'
import logo from '../assets/logo1.png'

const Navbar = () => {
    const navLinks: string[] = ["Home", "Shop", "Services", "About Us","Blog", "Contact Us"];
    
  return (
    <div className='flex flex-row items-center justify-around h-10 py-2 bg-gray-200 absolute top-0 left-0 right-0 z-10'>
          <div>
              <Image src={logo} alt="Logo" priority className='h-20 w-25' />
      </div>
          <div className='hidden md:flex'>
              {navLinks.map((link, index) => (
                  <a key={index} href={`/${link.toLowerCase()}`} className='mx-4 text-lg font-medium text-gray-700 hover:text-gray-900'>
                      {link}
                  </a>
              ))}
      </div>
          <div>
              <button className='md:hidden text-gray-700 hover:text-gray-900 focus:outline-none right-0 absolute mr-4 top-2'>
                  <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16'></path>
                  </svg>
                </button>
      </div>
    </div>
  )
}

export default Navbar
