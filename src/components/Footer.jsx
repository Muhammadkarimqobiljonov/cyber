import React from 'react'
import footer from '../assets/footer.png'
import location from '../assets/location.png'

const Footer = () => {
  return (
    <footer>
      <div className='mt-[82px]'>
        <img className='cursor-pointer w-[100%]' src={footer} alt="" />
      </div>

      <nav className='h-[150px] bg-[#000000]'>
        <div className='h-[150px] items-center w-[1200px] mx-auto flex justify-between'>
          <h1 className='text-white text-[27px] font-[650]'>cyber</h1>
          <ul className='flex gap-[200px]'>
            <li><a className='text-[#FFFFFF] font-[600]' href="#">Services</a></li>
            <li><a className='text-[#FFFFFF] font-[600]' href="#">Assistance to the buyer</a></li>
            <li><a href="#"><img className='pt-[9px] w-[180px]' src={location} alt="" /></a></li>
          </ul>
        </div>
      </nav>
    </footer>
  )
}

export default Footer
