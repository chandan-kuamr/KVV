import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function MyNavbar() {
  return (
 <>
 <div style={{display:"flex",justifyContent:"space-between",marginTop:'10px',position:'sticky', top:'0px',backgroundColor:'white',zIndex:'5'}}>

 <div>
   <img src="https://kannadigaravyaapaaravedike.com/assets/kvvlogo.png" alt="" style={{height:'70px',objectFit:'cover', marginLeft:"30px"}} />
 </div>
    
 <div style={{display:'flex',flexWrap:'wrap',justifyContent:'end',gap:'20px',marginRight:"30px"}}>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        {/* <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand> */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
           
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
            <Nav.Link href="/gallery">Gallery</Nav.Link>
            <Nav.Link href="/ourChapter">OurChapter</Nav.Link>
            <Nav.Link href="/contact">ContactUS</Nav.Link>
            <Nav.Link href="/faqs">FAQs</Nav.Link>
            <Nav.Link href="/loginRigister"> <button className='btn btn-primary'>Login/Rigister</button></Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
     </div>
     </div>
     </>

  );
}

export default MyNavbar;