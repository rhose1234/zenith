import Image from 'next/image'
import React from 'react'

export default function Partner() {
  return (
    <div className='grid justify-center lg:px-32 px-6 md:px-14'>
        <Image alt="partners"
        width={400}
        height={500}
        src="https://res.cloudinary.com/dthgvj1n9/image/upload/v1766737051/partners_sqhnpr.png"
        className='w-full py-16'
        />
      
    </div>
  )
}
