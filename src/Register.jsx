import React, { useState, useEffect } from "react";
import Form from 'react-bootstrap/Form';
import axios from 'axios'
import { Link } from "react-router-dom";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showPassword1, setShowPassword1] = useState(false);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        name: "",
        businessName: "",
        mobileNumber: "",
        email: "",
        businessCategory: "",
        chapter: "",
        refferedBy: "",
        password: "",
        confirmPassword: "",
        gstNumber: "",
        agree: []

    });


    const isvalidEmail = (email) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };



    const isvalidMobileNumber = (mobileNumber) => {
        const mobileRegex = /^[6-9]\d{9}$/;

        return mobileRegex.test(mobileNumber);
    }

    const isValidPassword = (password) => {
        // Regular expressions for password validation
        const symbolRegex = /[!@#$%^&*(),.?":{}|<>]/;
        const numberRegex = /[0-9]/;
        const upperCaseRegex = /[A-Z]/;
        const lowerCaseRegex = /[a-z]/;
        return (
            password.length >= 8 &&
            symbolRegex.test(password) &&
            numberRegex.test(password) &&
            upperCaseRegex.test(password) &&
            lowerCaseRegex.test(password)
        );
    };


     useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Updated validation errors:", errors);
    }
  }, [errors]);



    const validateForm = () => {
        let newErrors = {};

        if (!formData.name.trim()) newErrors.name = "Name is required";

        if (formData.email && !isvalidEmail(formData.email)) {
    newErrors.email = "Invalid email format";
  }

        if (!formData.mobileNumber) {
            newErrors.mobileNumber = "Phone number is required";
        } else if (!isvalidMobileNumber(formData.mobileNumber)) {
            newErrors.mobileNumber = "Phone number must be 10 digits";
        }


        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (!isValidPassword(formData.password)) {
            newErrors.password =
                "Password must be at least 8 characters long and contain at least one symbol, one number, one uppercase letter, and one lowercase letter";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Confirm password is required";
        } else if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Passwords must match";
        }


//         if (!formData.agree.includes("agree")) {
//   newErrors.agree = "You must agree to the terms and conditions";
// // }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;

    };



   const handleSubmit = async (e) => {
  e.preventDefault();

  const isvalid = validateForm();

  if (isvalid) {
    try {
      // send data to backend
      const response = await axios.post("http://localhost:4000/userRegister", formData);

      alert("Registration Successful!");
      console.log(" Server Response:", response.data);

      // reset form
      setFormData({
        name: "",
        mobileNumber: "",
        businessCategory: "",
        chapter: "",
        refferedBy: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error(" Error while sending data to backend:", error);
      alert("Something went wrong. Please try again!");
    }
  } else {
    console.log("Form validation failed:", errors);
  }
};







const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
        ...formData, [name]: value

    });

};

const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    let updatedAgree = [...formData.agree];
    if (checked) {
        updatedAgree.push(name);
    } else {

        updatedAgree = updatedAgree.filter((agree) => agree !== name);
    }

    setFormData({
        ...formData, agree: updatedAgree,
    });


};



return (
    <>
        <div className='container'>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                <div style={{
                    width: "650px",
                    height: "1500px",
                    backgroundColor: "white",
                    boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.3)",
                    borderRadius: "20px",
                }}>

                    <div style={{ margin: ' 40px 0px 0px  50px' }}>
                        <Link to='/loginRigister'  ><i class="bi bi-arrow-left" style={{ fontSize: '40px', color: 'black' }}></i> </Link>
                    </div>


                    <div  >
                        <h1 style={{ fontSize: '30px', textAlign: 'center' }}>Sign Up or Register</h1>
                        <p style={{ textAlign: 'center' }}>Register to continue!</p>

                    </div>



                    <div>
                        <form action=""  onSubmit={handleSubmit} style={{ padding: '60px', marginTop: '20px' }}>

                            <div>
                                <label htmlFor=""> User Name
                                    <span style={{ color: 'red' }}>*</span> </label>
                                <div>
                                    <input type="text" class=' form1' name="name" value={formData.name}
                                        onChange={handleChange} />
                                        {errors.name && <p style={{color:"red"}}>{errors.name}</p>}

                                </div>
                                {/* <p style={{ color: 'red' }}>Please  enter your name</p> */}
                                

                                {errors.name && <div className="error">{errors.name}</div>}
                            </div>


                            <div style={{ marginTop: '10px' }}>

                                <label htmlFor=""> Business Name /Company Name(optional)</label>

                                <div>
                                    <input type="text" class=' form1' name="businessName" value={formData.businessName} onChange={handleChange} />
                                </div>

                            </div>


                            <div style={{ marginTop: "20px" }}>
                                <label htmlFor=""> Mobile Number
                                    <span style={{ color: 'red' }}>*</span> </label>

                                <div style={{ position: 'relative', width: '100%' }} >

                                    <img
                                        src="https://app.kannadigaravyaapaaravedike.com/static/flag.png"
                                        alt="flag"
                                        style={{
                                            position: "absolute",
                                            left: "10px",
                                            top: "20px",
                                            transform: "translateY(-50%)",
                                            width: "20px",
                                            height: "20px",
                                        }}
                                    />
                                    <span style={{ position: 'absolute', left: '40px', top: '8px' }}> +91| </span>

                                    <input type="number" class=' form2' name='mobileNumber' value={formData.mobileNumber} onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}

                                    
                                    
                                    />
                                    {errors.mobileNumber && <div className="error">{errors.mobileNumber}</div>}
                                    


                                </div>
                            
                            </div>

                            <div style={{ marginTop: '10px' }}>

                                <label htmlFor=""> Email (optional)</label>

                                <div>
                                    <input type="email" class=' form1' name='email' value={formData.email} onChange={handleChange} />
                                    {errors.email && <div className="error">{errors.email}</div>}
                                </div>

                            </div>

                            <div style={{ marginTop: '20px' }}>

                                <label htmlFor=""> Business Category
                                    <span style={{ color: 'red' }}>*</span> </label>

                                <Form.Select aria-label="Default select example" className='form1' name='businessCategory' value={formData.businessCategory} onChange={handleChange} >
                                    <option></option>
                                    <option value="1">3D Printing</option>
                                    <option value="2">Accupressere</option>
                                    <option value="3">Advertising</option>
                                    <option value="3">Adcocate</option>
                                    <option value="3"> Aluminium &  Glass  Fabrication</option>
                                    <option value="3"> App Development</option>
                                    <option value="3"> Architect</option>
                                    <option value="3"> Audio %  Visual  rentels</option>
                                    <option value="3"> Audio %  Visual  Equipment</option>
                                    <option value="3"> Audit & Taxiation</option>
                                    <option value="3"> Bags Manufacturing</option>
                                    <option value="3"> Beauty  parlour </option>
                                    <option value="3"> Betal Nut Product </option>
                                    <option value="3"> Beverages & Sweets  </option>
                                    <option value="3"> Branding & Signages </option>
                                    <option value="3"> Business & Personal Loans </option>
                                    <option value="3">  Borewell & Services </option>
                                </Form.Select>

                            </div>

                            <div style={{ marginTop: '20px' }}>

                                <label htmlFor=""> Chapter
                                    <span style={{ color: 'red' }}>*</span> </label>

                                <Form.Select aria-label="Default select example" className='form1' name='chapter' value={formData.chapter} onChange={handleChange} >
                                    <option></option>
                                    <option value="1">3D Printing</option>
                                    <option value="2">Accupressere</option>

                                </Form.Select>
                                {/* <span style={{ color: 'red' }}> please select  chapter</span> */}

                            </div>


                            <div style={{ marginTop: "20px" }}>
                                <label htmlFor="">Reffered By (Optional)
                                </label>

                                <div style={{ position: 'relative', width: '100%' }} >


                                    <i class="bi bi-search" style={{
                                        position: "absolute",
                                        left: "10px",
                                        top: "20px",
                                        transform: "translateY(-50%)",
                                        width: "24px",
                                        height: "24px",
                                    }} ></i>


                                    <input type="text" class=' form2' name='refferedBy' value={formData.refferedBy} onChange={handleChange} />


                                </div>

                            </div>


                            <div style={{ marginTop: '20px', position: 'relative' }}>
                                <label htmlFor=""> Password
                                    <span style={{ color: 'red' }}>*</span> </label>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    className="form1"
                                    name='password'
                                    value={formData.password}
                                    onChange={handleChange}

                                />

                                <div
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: "absolute",
                                        right: "10px",
                                        top: "30px",
                                        color: "#555",
                                    }}>
                                    {showPassword ? (
                                        <i className="bi bi-eye-fill"></i>
                                    ) : (
                                        <i className="bi bi-eye-slash-fill"></i>
                                    )}

                                </div>
                                {/* < p style={{ color: 'red' }}>Password must be at least 6 characters long</p> */}

                                {errors.password && <div className="error">{errors.password}</div>}
                            </div >




                            <div style={{ marginTop: '20px', position: 'relative' }}>
                                <label htmlFor=""> Confirm Password
                                    <span style={{ color: 'red' }}>*</span> </label>

                                <input
                                    type={showPassword1 ? "text" : "password"}
                                    // id="password"
                                    className="form1"
                                    name='confirmPassword'
                                    value={formData.confirmPassword}
                                    onChange={handleChange}

                                />

                                <div
                                    onClick={() => setShowPassword1(!showPassword1)}
                                    style={{
                                        position: "absolute",
                                        right: "10px",
                                        top: "30px",
                                        color: "#555",
                                    }}>
                                    {showPassword1 ? (
                                        <i className="bi bi-eye-fill"></i>
                                    ) : (
                                        <i className="bi bi-eye-slash-fill"></i>
                                    )}

                                </div>
                                {/* < p style={{ color: 'red' }}>Confirm password is required</p> */}
                                
                                {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}



                            </div >


                            <div style={{ marginTop: '10px' }}>

                                <label htmlFor="">GST Number(optional)</label>

                                <div>
                                    <input type="number" class=' form1' name='gstNumber' value={formData.gstNumber} onChange={handleChange}
                                    
                                    />
                                      {errors.gstNumber && <div className="error">{errors.gstNumber}</div>}
                                </div>

                            </div>


                            <div style={{ marginTop: '20px' }}>





                                <div >

                                    <label htmlFor="">

                                        <input type="checkbox" name='agree'/> {"     "}
                                        <span className='span'>I agree to the  </span> <Link to='/termsOfUSe' className='check'>  Terms of use</Link ><span className='span'> and</span> <Link to='privacyPolicy' className='check' >Privacy Policy</Link>  <span className='span'> of Kanndigara Vyapara Vedike</span> </label>

                                    <label htmlFor=""></label>

                                    <label htmlFor="" style={{
                                        color:
                                            'gray'
                                    }}> Fields marked with <span style={{ color: 'gray' }}> *</span> are mandatory.</label>

                                </div>




                            </div>

                            <div style={{ marginTop: '20px' }}>
                                <button class=' button3 ' style={{ color: 'white', textDecoration: 'none' }}
                                     >  Register Now </button>

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
)
};


export default Register