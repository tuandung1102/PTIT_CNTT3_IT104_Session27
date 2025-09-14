import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home07 from './Home07'
import About07 from './About07'
import NotFound from './NotFound'

export default function Ex07() {
    return (
        <div className='flex'>
            <Routes>
                <Route path='/' element={<Home07/>}/>
                <Route path='/about' element={<About07/>}/>
                <Route path='*' element={<NotFound/>}/>
            </Routes>
        </div>
  )
}