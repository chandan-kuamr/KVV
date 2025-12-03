import React from 'react'

const ContactUs = () => {
  return (
    <>
      <div className='header'>
        <h1 style={{ position: 'absolute', bottom: '10px', left: '30px', color: 'grey', fontSize: '50px' }}>Contact US</h1>
      </div>

      <div className='container'>
        <h1 style={{ marginTop: '80px', fontWeight: 600, color: 'grey', fontSize: '24px', marginLeft: '220px' }}>Any Queries? Get In Touch With Us!</h1>
      </div>


      <div style={{ marginLeft: "290px" }}>

        <form action="" className='container' >

          <div style={{
            marginTop: '10px', display: 'flex', flexWrap: 'wrap', flexDirection: 'column', justifyContent: 'center'
          }}>

            <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column" }}>
              <label htmlFor="name" style={{ marginBottom: "5px", color: 'grey' }}>Name:</label>
              <input style={{ width: '600px', height: '40px' }} type="text" placeholder="Enter your name" />
            </div>


            <div style={{ marginBottom: "10px", display: "flex",  gap:'50px'}}>

              <label htmlFor="" style={{ marginBottom: "5px", color: 'grey' }}> You prefer to contact us : </label>


             <div style={{display:'flex',gap:'10px', marginLeft:'-30px',}}>
              
             <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1"></input>
              <label class="form-check-label" for="radioDefault1" style={{color:'grey'}}>
                Email
              </label>

              <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1"></input>
              <label class="form-check-label" for="radioDefault1" style={{color:'grey'}}>
                Phone
              </label>
              </div>
              
            </div>



            <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column" }}>
              <label htmlFor="name" style={{ marginBottom: "5px", color: 'grey' }}>Phone:</label>
              <input style={{ width: '600px', height: '40px' }} type="number" placeholder="Enter your mobile number" />
            </div>

            <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column" }}>
              <label htmlFor="name" style={{ marginBottom: "5px", color: 'grey' }}>Email:</label>
              <input style={{ width: '600px', height: '40px' }} type="email" placeholder="Enter  your email" />
            </div>

            <div style={{ marginBottom: "10px", display: "flex", flexDirection: "column" }}>
              <label htmlFor="name" style={{ marginBottom: "5px", color: 'grey' }}>Personal message (optional):</label>
              <textarea name="" id="" style={{ width: '600px', height: '80px' }}></textarea>

            </div>

            <p style={{ width: '600px', height: '80px', color: 'gray' }}>For your privacy and protection, we remind you that this email service is not for confidential inquiries. Please do not include any confidential information in your message (e.g. account numbers, credit card numbers, social insurance numbers, trade requests or other personal information).</p>

          </div>

          <div>
            <button className='btn btn-primary' style={{ marginTop: '20px', marginLeft:'250px' }}> Submit</button>

          </div>



        </form>


      </div>










    </>
  )
}

export default ContactUs