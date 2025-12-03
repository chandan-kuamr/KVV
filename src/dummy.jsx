import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [show, setShow] = useState(false);
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const navigate = useNavigate();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleLogin = async () => {
    if (!mobile || !password) {
      setErrorMsg(' Please fill all fields');    //⚠
      return;
    }

    try {
      const response = await axios.post("http://localhost:8765/userLogin", {
        Mobile: mobile,
        Password: password
      });

      console.log(response.data);

      if (response.data.message === "Login Successfull") {
        alert("✅ Login Successful!");
        navigate('/dashboard'); // redirect to dashboard
      } else {
        setErrorMsg(response.data.message || "User not found or invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg("Inavlid username or password");
    }


};


  return (

    <>
      <div className='container'>
        <div className='row'>
          <div className='flexCenter'>
            <div className='col-6' style={{ background: "", height: "500px", display: "flex", justifyContent: "center", alignItems: "", marginTop: "50px" }}>
              <div style={{ backgroundColor: "white", height: "450px", width: "450px", boxShadow: "5px 5px 25px 10px rgba(241, 233, 233, 1)", borderRadius: "20px" }}>

                <div>
                  <Link to='/loginRegister' > <button style={{ border: "white", borderRadius: "50px", backgroundColor: "white" }}> <i class="bi bi-arrow-left" style={{ fontSize: "20px", transform: "scaleX(1.5)", display: "inline-block", marginLeft: "30px", marginTop: "20px" }}></i></button></Link>
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <h2>Log in to your Account</h2>
                </div>

                <div className='text4' style={{ display: "flex", justifyContent: "center" }}>
                  <p>Welcome Back!</p>
                </div>

                <div className='RegForm'>
                  <label htmlFor="" style={{ fontWeight: "350" }} >Mobile Number</label></div>
                <div style={{ position: "relative", marginTop: "5px", marginBottom: "15px", marginLeft: "30px" }}>


                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "10px",
                      transform: "translateY(-50%)",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",

                    }}
                  >
                    <img
                      src="https://app.kannadigaravyaapaaravedike.com/static/flag.png"
                      alt="India Flag"
                      style={{ height: "12px", width: "12px" }}
                    />
                    <span style={{ fontWeight: "600" }}>+91</span>
                  </div>


                  <input
                    type="number"
                    required
                    maxLength="10"
                    value={mobile}
                    onChange={(e)=>{setMobile(e.target.value)}}
                    className='RegInputField'
                    style={{
                      paddingLeft: "70px", //
                      outline: "none", width: "370px"
                    }}
                  />
                </div>

                <div style={{ position: "relative", marginLeft: "30px", marginBottom: "20px" }}>
                  <div>
                    <label htmlFor="password">
                      Password
                    </label>
                  </div>

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
                    className="RegInputField"
                    style={{
                      width: "375px",
                      height: "44px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                      paddingRight: "40px",
                      paddingLeft: "10px",
                      fontSize: "15px",
                      outline: "none"
                    }}
                    required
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


                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      top: "65%",
                      right: "60px",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "gray",
                      fontSize: "18px"
                    }}
                  >
                    <i className={bi ${showPassword ? "bi-eye-slash" : "bi-eye"}}></i>
                  </span>
                </div>
                <div>
                  <Link to=''><button onClick={handleLogin} style={{ width: "375px", height: "46px", borderRadius: "10px", borderColor: "orange", backgroundColor: "white", marginLeft: "30px", background: "linear-gradient(to right, #ffb300b1, #ff8008)"}}>Login to your account</button></Link>

                </div>

                <div style={{ display: "flex", justifyContent: "space-around", marginTop: "15px" }}>
                  <Link to='/register'> <p>New User?Register Here</p></Link>
                  <Link variant="primary" onClick={handleShow}>
                    Forgot Password
                  </Link>
                </div>

              </div>

            </div>


            <div className='col-6' style={{ height: "500px", display: "flex", justifyContent: "center", boxShadow: "5px 5px 25px 10px rgba(241, 233, 233, 1)", alignItems: "center", marginTop: "20px" }}>
              <img src="https://app.kannadigaravyaapaaravedike.com/static/loginImage.JPG" alt="" style={{ height: "100%", width: "96%", objectFit: "cover" }} />
            </div>
          </div>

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


      </div>
    </>
  )
}

export default Login