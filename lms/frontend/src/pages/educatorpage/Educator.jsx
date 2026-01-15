import React from 'react'
import { Outlet } from 'react-router-dom'

function Educator() {
  return (
    <div>
      my-Educator
      <div>
      <Outlet />
      </div>
    </div>
  )
}

export default Educator
