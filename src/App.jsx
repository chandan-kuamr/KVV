import React from 'react'
import { BrowserRouter, Routes, Route, } from 'react-router-dom'
import Home from './Home'
import MyNavbar from './MyNavbar'
import Gallery from './Gallery'
import OurChapter from './OurChapter'
import ContactUs from './ContactUs'
import FAQs from './FAQs'
import About from './About'
import Login from './Login'
// import Footer from './Footer'
import PrivacyPolicy from './PrivacyPolicy'
import Terms_of_use from './Terms_of_use'
import RefundPolicy from './RefundPolicy'
import Register from './Register'
import Login2 from './Login2'
import Dashboard from './Dashboard'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/loginRigister' element={<Login></Login>}></Route>
           <Route path='/register' element={<Register></Register>}></Route>
           <Route path='/login' element={<Login2></Login2>}></Route>  
           <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route> 
                

          <Route path="/*" element={<>
            <MyNavbar></MyNavbar>
            <Routes>
              <Route path='/' element={<Home></Home>}></Route>
              <Route path='/about' element={<About></About>}></Route>
              <Route path='/gallery' element={<Gallery></Gallery>}></Route>
              <Route path='/ourChapter' element={<OurChapter></OurChapter>}></Route>
              <Route path='/contact' element={<ContactUs></ContactUs>}></Route>
              <Route path='/faqs' element={<FAQs></FAQs>}></Route>
              <Route path='/privacyPolicy' element={<PrivacyPolicy></PrivacyPolicy>}></Route>
              <Route path='/termsOfUse' element={<Terms_of_use></Terms_of_use>}></Route>
              <Route path='/refundPolicy' element={<RefundPolicy></RefundPolicy>}></Route>
            </Routes>

          </>
          } />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App