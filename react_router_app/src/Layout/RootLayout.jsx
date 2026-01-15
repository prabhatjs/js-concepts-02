import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'

function RootLayout() {
  return (
    <div>
      <Navbar/>
      <div>
      <Outlet/>
      </div>
     
    </div>
  )
}

export default RootLayout
