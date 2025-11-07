import React from 'react'
import iphone14 from '../assets/Iphone 14 pro 1.png'
import iphonegold from '../assets/iphone_gold.png'
import iphoneblck from '../assets/iphone_black.png'
import location from '../assets/location.png'
import footer from "../assets/footer.png"

const About = () => {
    return (
        <div>
            <div className='w-[100%] h-[650px] bg-center bg-cover bg-no-repeat' style={{ backgroundImage: `url(https://static.tildacdn.com/tild3139-3338-4335-b065-313165363434/billboard.jpg)` }}></div>

            <div className='w-[1300px] mx-auto'>
                <div className='flex justify-around mt-[200px]'>
                    <div>
                        <img className='transition-transform duration-600 hover:scale-110 w-[350px]' src={iphonegold} alt="" />
                    </div>

                    <div>
                        <h2 className='text-[#000000] text-[40px] mb-[20px] font-[700]'>Apple iPhone 14 Pro Max</h2>
                        <p className='mb-[20px] text-[32px] font-[500]'>$1399</p>
                        <div className='flex gap-[10px] mb-[20px]'>
                            <button className='cursor-pointer border-1 border-[#000000] w-[122px] h-[40px] rounded-[5px]'>1TB</button>
                            <button className='cursor-pointer border-1 border-[#000000] w-[122px] h-[40px] rounded-[5px]'>512gb</button>
                            <button className='cursor-pointer border-1 border-[#000000] w-[122px] h-[40px] rounded-[5px]'>256gb</button>
                            <button className='cursor-pointer border-1 border-[grey] w-[122px] h-[40px] rounded-[5px]'>128gb</button>
                        </div>
                        <h2 className='mt-[25px] w-[536px] text-[14px] text-[#6C6C6C] font-[400]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, suscipit. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero corrupti blanditiis eaque nam vel veniam commodi inventore, obcaecati odit labore, sit esse aliquid quod rem?</h2>
                        <div className='flex gap-[20px] mt-[30px]'>
                            <button onClick={() => alert("Please try again later")} className='cursor-pointer w-[260px] h-[56px] rounded-[5px] border-2 border-[black] font-[600]'>Add to Wishlist</button>
                            <button onClick={() => alert("Please try again later")} className='cursor-pointer w-[260px] h-[56px] rounded-[5px] bg-[black] text-white font-[600]'>Add to Card</button>
                        </div>
                    </div>
                </div>

                <div className='flex justify-around mt-[300px] mb-[200px]'>
                    <div>
                        <h2 className='text-[#000000] text-[40px] mb-[20px] font-[700]'>Apple iPhone 14 Pro Max</h2>
                        <p className='mb-[20px] text-[32px] font-[500]'>$1299</p>
                        <div className='flex gap-[10px] mb-[20px]'>
                            <button className='cursor-pointer border-1 border-[grey] w-[122px] h-[40px] rounded-[5px]'>1TB</button>
                            <button className='cursor-pointer border-1 border-[#000000] w-[122px] h-[40px] rounded-[5px]'>512gb</button>
                            <button className='cursor-pointer border-1 border-[#000000] w-[122px] h-[40px] rounded-[5px]'>256gb</button>
                            <button className='cursor-pointer border-1 border-[#000000] w-[122px] h-[40px] rounded-[5px]'>128gb</button>
                        </div>
                        <h2 className='mt-[25px] w-[536px] text-[14px] text-[#6C6C6C] font-[400]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, suscipit. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero corrupti blanditiis eaque nam vel veniam commodi inventore, obcaecati odit labore, sit esse aliquid quod rem?</h2>
                        <div className='flex gap-[20px] mt-[30px]'>
                            <button onClick={() => alert("Please try again later")} className='cursor-pointer w-[260px] h-[56px] rounded-[5px] border-2 border-[black] font-[600]'>Add to Wishlist</button>
                            <button onClick={() => alert("Please try again later")} className='cursor-pointer w-[260px] h-[56px] rounded-[5px] bg-[black] text-white font-[600]'>Add to Card</button>
                        </div>
                    </div>

                    <div>
                        <img className='transition-transform duration-600 hover:scale-110 w-[350px]' src={iphoneblck} alt="" />
                    </div>
                </div>
            </div>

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
                            <button className='cursor-pointer w-[216px] h-[45px] flex justify-center items-center text-[14px] font-[600] border-2 border-gray-500 rounded-[10px]'>View More</button>
                        </div>
                    </div>
                </div>
            </div>

            <div>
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
            </div>
        </div>
    )
}

export default About
