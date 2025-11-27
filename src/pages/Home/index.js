import React from 'react'
import Header from '../../components/Header'
import Intro from '../../pages/Home/Intro'
import About from '../../pages/Home/About'
import Projects from '../../pages/Home/Projects'
import Courses from '../../pages/Home/Courses'
import Contact from '../../pages/Home/Contact'
import Footer from '../../pages/Home/Footer'
import LeftSider from '../../pages/Home/LeftSider'
import { useSelector } from 'react-redux'
import Education from '../../pages/Home/Education'

function Home() {
  const {portfolioData}= useSelector((state) => state.root)
  return (
    <div>
        <Header/>

        {portfolioData && (
          <div className='bg-primary sm:px-5'>
              <Intro/>
     <About/>
     <Education/>
     <Projects/>
     <Courses/>
     <Contact/>
     <Footer/>
     <LeftSider/>
          </div>
            
        )}
        
    </div>
  )
}

export default Home