import React from 'react'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Header/>
        <Navbar/>
        {/* <Outlet/> */}
        <Footer/>
    </div>
  )
}

export default Home