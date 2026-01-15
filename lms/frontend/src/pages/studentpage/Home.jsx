import React from 'react'
import Navbar from '../../components/students/Navbar'
import Hero from '../../components/students/Hero'
import Company from '../../components/students/Company'
import CoursesSection from '../../components/students/CoursesSection'
import Testimonial from '../../components/students/Testimonial'
import { dummyTestimonial } from '../../assets/assets'
import CallToAction from '../../components/students/CallToAction'
import Footer from '../../components/students/Footer'

function Home() {
  return (
    <div className='flex flex-col items-center space-y-7 text-center'>
      <Hero/>
      <Company/>
      <CoursesSection/>
      <Testimonial />
      <CallToAction/>
      <Footer/>
    </div>
  )
}

export default Home
