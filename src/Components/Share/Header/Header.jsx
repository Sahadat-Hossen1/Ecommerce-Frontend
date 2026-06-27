import React from 'react'
import Nav from '../Nav/Nav'

export default function Header() {
  return (
    <div className='sticky top-0 left-0 z-50 w-full border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-xl'>
      <Nav/>
    </div>
  )
}
