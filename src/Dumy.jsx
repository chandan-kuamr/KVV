import React from 'react'
import {BrowserRouter,Routes,Route, } from 'react-router-dom'
import Home from './Home'
import MyNavbar from './MyNavbar'
import Gallery from './Gallery'
import OurChapter from './OurChapter'
import ContactUs from './ContactUs'
import FAQs from './FAQs'
import About from './About'
import Login from './Login'
import Footer from './Footer'
import PrivacyPolicy from './PrivacyPolicy'
import Terms_of_use from './Terms_of_use'
import RefundPolicy from './RefundPolicy'

const App = () => {
  return (
    <>
     <BrowserRouter>
     <MyNavbar></MyNavbar>
     <Routes>
      <Route  path='/' element={<Home></Home>}></Route>
      <Route  path='/about' element={<About></About>}></Route>
      <Route  path='/gallery' element={<Gallery></Gallery>}></Route>
      <Route  path='/ourChapter' element={<OurChapter></OurChapter>}></Route>
      <Route  path='/contact' element={<ContactUs></ContactUs>}></Route>
      <Route  path='/faqs' element={<FAQs></FAQs>}></Route>
      <Route  path='/loginRigister' element={<Login></Login>}></Route>
        <Route  path='/privacyPolicy' element={<PrivacyPolicy></PrivacyPolicy>}></Route>
          <Route  path='/termsOfUse' element={<Terms_of_use></Terms_of_use>}></Route>
            <Route  path='/refundPolicy' element={<RefundPolicy></RefundPolicy>}></Route>

      
     </Routes>
     </BrowserRouter>
    
    </>
  )
}

export default App







<BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
 
        <Route path="/*" element={<>
                                    <Mynav />
                                    <Routes>
                                          <Route path="/" element={<Home />}></Route>
                                          <Route path="/about" element={<About />}></Route>
                                          <Route path="/gallery" element={<Gallery />}></Route>
                                          <Route path="/ourchapter" element={<OurChapters />}></Route>
                                          <Route path="/contactus" element={<Contactus />}></Route>
                                          <Route path="/faqs" element={<Faqs />}></Route>
                                          <Route path="/privacypolicy" element={<PrivacyPolicy />}></Route>
                                          <Route path="/refundpolicy" element={<RefunPolicy />}></Route>
                                          <Route path="/termsofuse" element={<TermsofUse />}></Route>
                                          <Route path="/user" element={<Users />}></Route>
                                          <Route path="/updateuser/id" element={<UpdateUser />}></Route>
                                    </Routes>
                                    <Footer />
                                  </>
                                }/>
      </Routes>
    </BrowserRouter>