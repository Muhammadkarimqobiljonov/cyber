import React from 'react'
import search from '../assets/Search.png'
import nav_icons from '../assets/nav_icons.png'
import iphone from '../assets/Header_iphone.png'

const Header = () => {
  return (
    <header className='h-[100px] w-100% bg-[#FFFFFF]'>
        <div className='h-[630px] bg-[#211C24]'>
            <div className='flex justify-between items-center h-[630px] w-[1200px] mx-auto'>
                <div>
                    <h4 className='text-[#989595] font-[650] text-[25px]'>Pro.Beyond.</h4>
                    <h2 className='text-[#FFFFFF] text-[90px] font-[310]'>IPhone 14<span className='font-[650]'> pro</span></h2>
                    <h3 className='text-[#989595] font-[350] text-[20px]'>Created to change everything for the better. For everyone</h3>
                    <button className='w-[190px] h-[55px] flex justify-center items-center border-1 text-white mt-[15px] border-[white] rounded-[15px]'>Shop Now</button>
                </div>
                <div>
                    <img className='h-[630px]' src={iphone} alt="" />
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header
