import React from 'react'
import {Link} from 'react-router-dom'

const Footer = () => {
  return (
    <>
    
            <div class="row"  className='container-fluid' style={{backgroundColor:"#333"}} >
     
              <div style={{display:'flex',flexWrap:'wrap'}}>
                <div class='col-3' style={{  display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <img src="https://kannadigaravyaapaaravedike.com/assets/kvvlogo.png" alt="" style={{ marginTop: '20px', objectFit: 'contain' }} />
                    <br />
                    <h1 className='font8'>Kannadigara Vyapaara Vedike </h1>
                </div>


                <div class='col-3' style={{}}>

                    <div style={{ display: 'flex', flexDirection: 'column', marginTop: '50px', marginLeft: '90px' ,color:'white',}}>
                        <p><Link to='/' className='footer'><i class="bi bi-arrow-right"></i> Home</Link></p>
                        <p> <Link to='/about' className='footer'><i class="bi bi-arrow-right"></i> About</Link></p>
                        <p> <Link to='/ourChapter' className='footer'><i class="bi bi-arrow-right"></i> Our Chapter </Link></p>
                        <p> <Link to ='/contact' className='footer'><i class="bi bi-arrow-right"></i> Contact Us</Link></p>
                        <p> <Link to='/faqs' className='footer'><i class="bi bi-arrow-right"></i> FAQs</Link></p>
                        <p> <Link to='/loginRigister' className='footer'><i class="bi bi-arrow-right"></i> Login/Register</Link></p>
                    </div>

                </div>



                <div class='col-3' style={{ }}>

                    <p style={{ textAlign: 'center', marginTop: '50px',color:'white' }}><i class="bi bi-geo-alt"></i> Business And Beyond
                        N-1505, Purva Highlands, Mallasandra, off kanakapura road 560109</p>

                    <p style={{ textAlign: 'center',color:'white' }}><i class="bi bi-envelope"></i> KaVyaaVe@gmail.com</p>

                    <h5 style={{ textAlign: 'center', marginTop: '50px',color:'white'}}>  Follow Us! </h5>
                    <div style={{ display: 'flex', gap: '30px', justifyContent: 'center',color:'white' }}>
                        <h2><i class="bi bi-facebook"></i></h2>
                        <h2><i class="bi bi-youtube"></i></h2>
                        <h2> <i class="bi bi-instagram"></i></h2>
                    </div>

                </div>


                <div class='col-3' style={{ }}>
                    <h4 style={{ textAlign: 'center', marginTop: '50px',color:'white' }}>ContactUs</h4>
                    <form action="">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px', }}>
                            <input className='formStyle' type="text" placeholder='Enter Your name' />
                            <input className='formStyle' type="number" placeholder='Enter Your number' />
                            <input className='formStyle' type="email" placeholder='Enter Your email (optional)' />
                            <textarea className='formStyle' placeholder='Enter Your query' />
                            <button className='button'>Submit</button>
                        </div>

                    </form>


                </div>

                </div>

                <div ></div>
                <div style={{display:'flex',flexWrap:'wrap',justifyContent:
                    'space-between',color:'white',marginTop:"15px",}}>

                    <div style={{display:'flex',flexWrap:'wrap',color:'white',marginTop:"15px",gap:'10px'}}>

                    <p> <Link to='/privacyPolicy' className='footer'>Privacy Policy | </Link></p>

                     <p> <Link to='/termsOfUse' className='footer'>Terms of Use  | </Link></p>

                      <p> <Link to='/refundPolicy' className='footer'>Refund Policy | </Link></p>
                    </div>

                    <div style={{marginTop:"15px"}}>

                    <p>© 2025 Business And Beyond. All Rights Reserved</p>
                    </div>
                </div>


            </div>

    
    
    
    
    </>
  )
}

export default Footer