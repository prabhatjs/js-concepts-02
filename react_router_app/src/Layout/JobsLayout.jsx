import React from 'react'
import { Outlet } from 'react-router'

function JobsLayout() {
  return (
    <div>
      <h2>Jobs Opening</h2>
      <p>List of current jobs in our Company</p>
      <Outlet/>
    </div>
  )
}

export default JobsLayout
