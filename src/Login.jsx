// import React from 'react'

import { Link } from "react-router-dom";

const Login = () => {
  return (
    <>
      <div className=' container'>


        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
        width: "650px",
        height: "523px",
        backgroundColor: "white",
        boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.4)",
        borderRadius: "20px", }}>

            <div style={{ display: 'flex', justifyContent: 'center' ,marginTop:'30px' }}>
              <img src=" https://app.kannadigaravyaapaaravedike.com/static/kvvlogo.png" alt="" />
            </div>

            <div style={{padding:'0px 20px 0px 30px'}}>

              <h1 style={{ fontSize: '30px', fontWeight: '800', color: '#f0a106', marginTop: '20px' }}>ಕನ್ನಡಿಗರ ವ್ಯಾಪಾರ ವೇದಿಕೆಗೆ ಸ್ವಾಗತ! </h1>
              <p style={{ color: '#f0a106' }}>Welcome to Kannadigara Vyaapaara Vedike</p>
              <p>Join a powerful network of professionals & businesses.</p>
            </div>
            <div  style={{display:'flex' ,justifyContent:'center',flexDirection:'column', gap:'10px',margin:'0px 20px 0px 30px'}}>

                 <Link to='/login'> <button  class=' button1'>  Log In  </button> </Link> 

               <Link to='/register'  > <button  class=' button2 ' style={{ color:'black', textDecoration:'none'}}>  Register Now </button> </Link>

            </div>





          </div>


        </div>

      </div>

    </>
  )
}

export default Login