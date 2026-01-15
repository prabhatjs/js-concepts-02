import React from 'react'
import { assets } from '../../assets/assets'

function CallToAction() {
  return (
    <div className='flex flex-col items-center gap-4 pt-10 pb-24 px-8 md:px-0'>
          <h1 className='text-xl md:text-4xl text-gray-800 font-semibold'>Learn anything, anytime, anywhere</h1>
          <p className='text-gray-500 sm:text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br/>
            Cupiditate maxime eveniet adipisci, 
            dignissimos doloribus error sapiente accusamus veritatis officia eius.</p>

            <div className='flex items-center font-medium gap-6 mt-4'>
              <button className='bg-blue-600 text-white rounded-md px-10 py-3'>Get started</button>
              <button className='flex  rounded-md px-10 py-3 gap-1 items-center'>Learn more <img src={assets.arrow_icon} alt='arrowicon'/> </button>
            </div>
    </div>
  )
}

export default CallToAction
