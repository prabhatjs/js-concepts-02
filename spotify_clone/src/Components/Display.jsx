import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DisplayHome from './DisplayHome'
import DisplayAlbum from './DisplayAlbum'

function Display() {
  return (
    <div className='w-[100%] m-2 px-6 pt-4 rounded bg-black text-white overflow-auto lg:w-[75%] lg:mr-0'>
            <Routes>
                <Route path='/' element={<DisplayHome/>}/>
                <Route path='/album/:id' element={<DisplayAlbum/>}/>
            </Routes>
    </div>
  )
}

export default Display
