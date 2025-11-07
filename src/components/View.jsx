import React from 'react'

const View = () => {
    return (
        <div>
            <div className='h-[1260px] bg-[#f8f8f8]'>
                <div className='w-[1300px] mx-auto pt-[100px]'>
                    <div className='h-[1040px] bg-[#FFFFFF] pt-[50px] pb-[50px] pr-[50px] pl-[50px]'>
                        <h2 className='text-[24px] font-[500]'>Details</h2>

                        <p className='pt-[40px] text-[14px] text-[#9D9D9D]'>Just as a book is judged by its cover, the first thing you notice when you pick up a modern smartphone is the display. Nothing surprising, because advanced technologies allow you to practically level the display frames and cutouts for the front camera and speaker, leaving no room for bold design solutions. And how good that in such realities Apple everything is fine with displays. Both critics and mass consumers always praise the quality of the picture provided by the products of the Californian brand. And last year's 6.7-inch Retina panels, which had ProMotion, caused real admiration for many.</p>

                        <h2 className='text-[24px] font-[500] pt-[30px]'>Screen</h2>
                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[40px]'>
                            <h2 className='text-[#000000] font-[450]'>Screen diagonal</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>6.7</p>
                            </div>
                        </div>

                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[40px]'>
                            <h2 className='text-[#000000] font-[450]'>The screen resolution</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>2796x1290</p>
                            </div>
                        </div>

                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[40px]'>
                            <h2 className='text-[#000000] font-[450]'>The screen refresh rate</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>120 Hz</p>
                            </div>
                        </div>

                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[40px]'>
                            <h2 className='text-[#000000] font-[450]'>The pixel density</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>460 ppi</p>
                            </div>
                        </div>

                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[40px]'>
                            <h2 className='text-[#000000] font-[450]'>Screen type</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>OLED</p>
                            </div>
                        </div>

                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[120px]'>
                            <h2 className='text-[#000000] font-[450]'>Screen diagonal</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>Dynamic Island <br /> Always-On display <br /> HDR display <br /> True Tone <br />Wide color (P3)</p>
                            </div>
                        </div>

                        <h2 className='text-[24px] font-[500]'>CPU</h2>

                        <div className='flex justify-between mt-[30px] border-b-1 border-b-gray-500 h-[40px]'>
                            <h2 className='text-[#000000] font-[450]'>CPU</h2>
                            <div>
                                <p className='text-[15px] font-[400]'>A16 Bionic</p>
                            </div>
                        </div>

                        <div className='flex justify-center mt-[50px]'>
                            <button className='w-[216px] h-[45px] flex justify-center items-center text-[14px] font-[600] border-2 border-gray-500 rounded-[10px]'>View More</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default View
