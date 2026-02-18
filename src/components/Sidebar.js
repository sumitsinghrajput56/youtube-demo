import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='col-span-1 shadow-lg'>
       <div>
         <h1 className='font-bold'>Subscription</h1>
        <ul>
            <Link to="/"><li>Home</li></Link>
            <li>Cricket</li>
            <li>Movie</li>
        </ul>
         <h1 className='font-bold mt-10'>Subscription</h1>
        <ul>
            <li>Home</li>
            <li>Cricket</li>
            <li>Movie</li>
        </ul>
         <h1 className='font-bold mt-10'>Subscription</h1>
        <ul>
            <li>Home</li>
            <li>Cricket</li>
            <li>Movie</li>
        </ul>
       </div>
        
    </div>
  )
}

export default Sidebar