import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import search from './assets/Search.png'
import nav_icons from './assets/nav_icons.png'

const App = () => {
  return (
    <div>
      <header className='h-[100px] w-100% bg-[#FFFFFF]'>
        <nav className='flex justify-between items-center w-[1200px] mx-auto h-[100px]'>
          <div className='flex items-center gap-[47px]'>
            <h1 className='text-[#000000] text-[27px] font-[650]'>cyber</h1>
            <div className='flex w-[336px] h-[49px] bg-[#F5F5F5] rounded-[10px] justify-start pl-[15px] items-center'>
              <img className='w-[30px] h-[30px]' src={search} alt="search" />
              <input className='h-[42px] rounded-[10px] border-none pl-[15px] outline-none text-[14px] font-[550] w-[260px]' type="text" placeholder='Search' />
            </div>
          </div>
          <ul className='flex items-center gap-[82px]'>
            <li><a className='text-gray-500 font-[550] hover:text-[black] transition duration-500' href="#"><Link to="/">Home</Link></a></li>
            <li><a className='text-gray-500 font-[550] hover:text-[black] transition duration-500' href="#"><Link to={'/About'}>About</Link></a></li>
            <li><a className='text-gray-500 font-[550] hover:text-[black] transition duration-500' href="#">Contact Us</a></li>
            <li><a className='text-gray-500 font-[550] hover:text-[black] transition duration-500' href="#">Blog</a></li>
            <li><a href="#"><img className='w-[120px]' src={nav_icons} alt="" /></a></li>
          </ul>
        </nav>
      </header>

      <Outlet />
    </div>
  )
}

export default App
