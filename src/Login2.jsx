import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import axios from 'axios';


const Login2 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [show, setShow] = useState(false);

    const [number, setnumber] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const navigate = useNavigate();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


 const handleLogin = async () => {

    if (!number || !password) {
      setErrorMsg(' Please fill all fields');    //⚠
      return;
    }
    try {
      const response = await axios.post("http://localhost:4000/userLogin", {
        mobileNumber: number,
        password: password
      });

      console.log(response.data);

      if (response.data.message === "Login Successfull") {
        alert("✅ Login Successfull!");
        navigate('/dashboard'); // redirect to dashboard
      } else {
        setErrorMsg(response.data.message || "User not found or invalid credentials");
      }
    }
 catch (error) {
      console.error("Login error:", error);
      setErrorMsg("Inavlid username or password");
    }


 }


  return (
    <>

      <div className='row' style={{ marginTop: '1px' }}>

        <div class='col-6' style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>

          <div style={{
            width: "500px",
            height: "600px",
            backgroundColor: "white",
            boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.3)",
            borderRadius: "20px",
          }}>

            <div style={{ margin: ' 20px 0px 0px  30px' }}>
              <Link to='/loginRigister'  ><i class="bi bi-arrow-left" style={{ fontSize: '40px', color: 'black' }}></i> </Link>
            </div>

            <div  >
              <h1 style={{ fontSize: '35px', textAlign: 'center' }}>Log in to your Account</h1>
              <p style={{ textAlign: 'center', color: 'gray' }}>Welcome Back!</p>

            </div>



            <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', width: '100%', marginTop: '5px' }}>





              <div style={{ marginLeft: '45px' }}>
                <label htmlFor=""> Mobile Number
                  <span style={{ color: 'red' }}>*</span> </label>

                <div style={{ position: 'relative', }} >

                  <img
                    src="https://app.kannadigaravyaapaaravedike.com/static/flag.png"
                    alt="flag"
                    style={{
                      position: "absolute",
                      left: "10px",
                      top: "25px",
                      transform: "translateY(-50%)",
                      width: "20px",
                      height: "20px",
                    }}
                  />
                  <span style={{ position: 'absolute', left: '40px', top: '12px' }}> +91| </span>

                  <input type="number" class=' lform1'
                   required
                    maxLength="10"
                    value={number}
                    onChange={(e)=>{setnumber(e.target.value)}}
                  
                  
                  />


                </div>
                {/* <p style={{ color: 'red' }}>Mobile  number is required</p> */}
              </div>




              <div style={{ marginTop: '30px', marginLeft: '45px', position: 'relative', flexDirection: "column" }}>
                <label htmlFor=""> Password
                </label> <br />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="lform1"
                  value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}

                />
                {errorMsg && (
  <p style={{
    color: "red",
    fontSize: "13px",
    marginTop: "10px",
    marginLeft: "30px"
  }}>
    {errorMsg}
  </p>
 )}

                <div
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "90px",
                    top: "38px",
                    color: "#555",
                  }}>
                  {showPassword ? (
                    <i className="bi bi-eye-fill"></i>
                  ) : (
                    <i className="bi bi-eye-slash-fill"></i>
                  )}

                </div>
                 
                {/* < p style={{ color: 'red' }}>Password  is required</p> */}

              </div >


              <div style={{ marginLeft: '45px', marginTop:'40px' }}>

                <Link to=''>< button class='lbutton' onClick={handleLogin}>Login  to your account</button> </Link> 
              </div>


              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '30px' }}>
                <Link to='/register'> <p> New User? Register Here</p></Link>

                <Link variant="primary" onClick={handleShow}>
                  Forgot Password
                </Link>
              </div>







            </div >





          </div>



        </div>







        <div class='col-6' style={{ padding: '20px' }} >


          <img src="https://app.kannadigaravyaapaaravedike.com/static/loginImage.JPG" alt="" style={{ objectFit: 'cover', height: '90vh', boxShadow: "5px 5px 15px rgba(249, 239, 239, 0.3)", marginRight: '20px' }} />



        </div>


        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
          centered
          dialogClassName='custom-modal'
        >


          <Modal.Title className="w-100 text-center" style={{ fontWeight: "500", fontSize: "18px", marginTop: "10px", marginBottom: "0px" }}>Password Reset</Modal.Title>

          <Modal.Body style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <p style={{ fontSize: "13px", fontWeight: "370", textAlign: "center", marginTop: "0px" }}> Please contact the admin to reset your password.</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button variant="secondary" onClick={handleClose} style={{ width: "130px", height: "35px", background: "linear-gradient(to right, #ffb300b1, #ff5208ff)", borderRadius: "10px", textAlign: "center" }}>
                Close
              </Button>
            </div>
          </Modal.Body>

          {/* <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button variant="primary">Understood</Button>
            </Modal.Footer> */}
        </Modal>



      </div >

    </>
  )
}

export default Login2