import React from 'react'
import Contact from '../components/Contact'
import { Outlet } from 'react-router'

function ContactLayout() {
  return (
    <div>
      <Contact/>
      <Outlet/>
    </div>
  )
}

export default ContactLayout
