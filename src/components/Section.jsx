import React from 'react'
import one from '../assets/section_1.png'
import two from '../assets/section_2.png'
import three from '../assets/section_3.png'
import four from '../assets/section_4.png'
import iphone14 from '../assets/Iphone 14 pro 1.png'
import airpodsMax from '../assets/AirpodsMax.png'
import smartwatch from '../assets/smartwatch.png'
import iphone_1 from '../assets/iphone_TB.png'

const Section = () => {
  return (
    <section>
      <div className='flex justify-center mt-[50px]'>

        <div>
          <img className='w-[380px]' src={one} alt="" />
        </div>
        <div>
          <img className='w-[380px]' src={two} alt="" />
        </div>
        <div>
          <img className='w-[380px]' src={three} alt="" />
        </div>
        <div>
          <img className='w-[380px]' src={four} alt="" />
        </div>

      </div>

      <div>
        <h2 className='pl-[160px] text-[30px] font-[500] mt-[40px]'>Discounts up to -50%</h2>
      </div>

      <div className='flex justify-between w-[1200px] mx-auto mt-[50px]'>
        <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
          <div className='flex justify-center pt-[45px]'>
            <div className='w-[200px] h-[200px] flex justify-center items-center'>
              <img className='w-[160px]' src={iphone14} alt="" />
            </div>
          </div>
          <div className='flex justify-center'>
            <div className='w-[230px] text-center'>
              <h2 className='text-[#000000] font-[500]'>Apple iPhone 14 Pro Max 128GB Deep Purple </h2>
              <h3 className='text-[24px] font-[600] mt-[10px]'>$1437</h3>
              <div className='flex justify-center'>
                <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
              </div>
            </div>
          </div>

        </div>

        <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
          <div className='flex justify-center pt-[45px]'>
            <div className='w-[200px] h-[200px] flex justify-center items-center'>
              <img className='w-[160px]' src={airpodsMax} alt="" />
            </div>
          </div>
          <div className='flex justify-center'>
            <div className='w-[230px] text-center'>
              <h2 className='text-[#000000] font-[500]'>AirPods Max Silver
                Starlight Aluminium  </h2>
              <h3 className='text-[24px] font-[600] mt-[10px]'>$549</h3>
              <div className='flex justify-center'>
                <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
              </div>
            </div>
          </div>

        </div>

        <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
          <div className='flex justify-center pt-[45px]'>
            <div className='w-[200px] h-[200px] flex justify-center items-center'>
              <img className='w-[160px]' src={smartwatch} alt="" />
            </div>
          </div>
          <div className='flex justify-center'>
            <div className='w-[230px] text-center'>
              <h2 className='text-[#000000] font-[500]'>Apple Watch Series 9 GPS 41mm Starlight Aluminium  </h2>
              <h3 className='text-[24px] font-[600] mt-[10px]'>$399</h3>
              <div className='flex justify-center'>
                <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
              </div>
            </div>
          </div>

        </div>

        <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
          <div className='flex justify-center pt-[45px]'>
            <div className='w-[200px] h-[200px] flex justify-center items-center'>
              <img className='w-[160px]' src={iphone_1} alt="" />
            </div>
          </div>
          <div className='flex justify-center'>
            <div className='w-[230px] text-center'>
              <h2 className='text-[#000000] font-[500]'>Apple iPhone 14 Pro Max 1TB Deep Purple </h2>
              <h3 className='text-[24px] font-[600] mt-[10px]'>$1499</h3>
              <div className='flex justify-center'>
                <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Section
