import React from 'react'
import slide from '../assets/slide.png'
import main from '../assets/Main.png'
import slide_img from '../assets/slide_img.png'
import search from '../assets/Search.png'
import iphone14 from '../assets/Iphone 14 pro 1.png'
import camera from '../assets/camera.png'
import smartwatch from '../assets/smartwatch.png'
import airpodsMax from '../assets/AirpodsMax.png'
import smartsamsung from '../assets/watch_sl.png'
import zfold from '../assets/zfold.png'
import airpods from '../assets/airpods.png'
import ipad from '../assets/ipad.png'

const Main = () => {
    return (
        <main>
            <div>
                <img className='w-[100%]' src={main} alt="" />
            </div>
            <div className='h-[352px] w-[100%] bg-[#FAFAFA]'>
                <div className='flex justify-between w-[1200px] mx-auto items-center pt-[55px]'>
                    <h2 className='text-[#000000] text-[24px] font-[550]'>Browse By Category</h2>
                    <div>
                        <img className='cursor-pointer' src={slide} alt="" />
                    </div>
                </div>
                <div className='w-[1200px] mx-auto flex justify-center pt-[45px]'>
                    <img src={slide_img} alt="" />
                </div>
            </div>

            <div className='w-[1200px] mx-auto'>
                <div className='flex w-[336px] h-[49px] mt-[25px] mb-[25px] bg-[#F5F5F5] rounded-[10px] justify-start pl-[15px] items-center'>
                    <img className='w-[30px] h-[30px]' src={search} alt="search" />
                    <input className='h-[42px] rounded-[10px] border-none pl-[15px] outline-none text-[14px] font-[550] w-[260px]' type="text" placeholder='Search' />
                </div>

                <div className='flex flex-wrap gap-[40px]'>
                    <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
                        <div className='flex justify-center pt-[45px]'>
                            <div className='w-[200px] h-[200px] flex justify-center items-center'>
                                <img className='w-[160px]' src={iphone14} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='w-[230px] text-center'>
                                <h2 className='text-[#000000] font-[500]'>Apple iPhone 14 Pro Max 128GB Deep Purple </h2>
                                <h3 className='text-[24px] font-[600] mt-[10px]'>$900</h3>
                                <div className='flex justify-center'>
                                    <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
                        <div className='flex justify-center pt-[45px]'>
                            <div className='w-[200px] h-[200px] flex justify-center items-center'>
                                <img className='w-[160px]' src={camera} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='w-[230px] text-center'>
                                <h2 className='text-[#000000] font-[500]'>Blackmagic Pocket Cinema Camera 6k </h2>
                                <h3 className='text-[24px] font-[600] mt-[10px]'>$2535</h3>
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
                                <img className='w-[160px]' src={smartsamsung} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='w-[230px] text-center'>
                                <h2 className='text-[#000000] font-[500]'>Samsung Galaxy Watch6 Classic 47mm Black</h2>
                                <h3 className='text-[24px] font-[600] mt-[10px]'>$369</h3>
                                <div className='flex justify-center'>
                                    <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
                        <div className='flex justify-center pt-[45px]'>
                            <div className='w-[200px] h-[200px] flex justify-center items-center'>
                                <img className='w-[160px]' src={zfold} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='w-[230px] text-center'>
                                <h2 className='text-[#000000] font-[500]'>Galaxy Z Fold5 Unlocked | 256GB | Phantom Black</h2>
                                <h3 className='text-[24px] font-[600] mt-[10px]'>$1799</h3>
                                <div className='flex justify-center'>
                                    <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
                        <div className='flex justify-center pt-[45px]'>
                            <div className='w-[200px] h-[200px] flex justify-center items-center'>
                                <img className='w-[160px]' src={airpods} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='w-[230px] text-center'>
                                <h2 className='text-[#000000] font-[500]'>Galaxy Buds FE
                                    Graphite </h2>
                                <h3 className='text-[24px] font-[600] mt-[10px]'>$99.99</h3>
                                <div className='flex justify-center'>
                                    <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[44px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className='w-[270px] h-[430px] bg-[#F6F6F6] rounded-[10px]'>
                        <div className='flex justify-center pt-[45px]'>
                            <div className='w-[200px] h-[200px] flex justify-center items-center'>
                                <img className='w-[160px]' src={ipad} alt="" />
                            </div>
                        </div>
                        <div className='flex justify-center'>
                            <div className='w-[230px] text-center'>
                                <h2 className='text-[#000000] font-[500]'>Apple iPad 9 10.2" 64GB Wi-Fi Silver (MK2L3) 2021 </h2>
                                <h3 className='text-[24px] font-[600] mt-[10px]'>$398</h3>
                                <div className='flex justify-center'>
                                    <button className='cursor-pointer text-[14px] font-[500] rounded-[10px] mt-[20px] w-[190px] h-[45px] flex justify-center items-center bg-[black] text-white'>Buy Now</button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main
