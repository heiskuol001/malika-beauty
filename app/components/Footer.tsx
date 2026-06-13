import React from 'react'

const Footer = () => {
  return (
    <div className='py-4 bg-gray-200 text-black flex flex-col items-center justify-around mt-auto md:flex-row'>
          <div className='flex flex-col items-center justify-center'>
                <p className='text-sm'>© 2024 Your Company. All rights reserved.</p>
      </div>
          <div className='flex flex-col items-center justify-center'>
                <a href="/privacy" className='text-sm text-gray-700 hover:text-gray-900 mx-2'>Privacy Policy</a>
                <a href="/terms" className='text-sm text-gray-700 hover:text-gray-900 mx-2'>Terms of Service</a>
      </div>
          <div className='flex flex-col items-center justify-center'>
                <a href="https://www.facebook.com" className='text-sm text-gray-700 hover:text-gray-900 mx-2'>Facebook</a>
                <a href="https://www.twitter.com" className='text-sm text-gray-700 hover:text-gray-900 mx-2'>Twitter</a>
                <a href="https://www.linkedin.com" className='text-sm text-gray-700 hover:text-gray-900 mx-2'>LinkedIn</a>
      </div>
    </div>
  )
}

export default Footer
