import React from 'react'
import Header from './Header'
import Main from './Main'
import Section from './Section'
import Footer from './Footer'

const Home = () => {
  return (
    <div>
      <Header />
      <div className='mt-[630px]'>
        <Main />
      </div>
      <Section />
      <Footer />
    </div>
  )
}

export default Home

