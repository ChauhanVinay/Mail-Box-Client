import React, { useState } from 'react';

// 1. Importing required layout and UI components from React Bootstrap
import { Container, Card, Form, Button, Alert, Navbar, Nav } from 'react-bootstrap';

// 2. Importing Firebase authentication functions and your config
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase'; 

export default function Signup() {
  // --- STATE VARIABLES ---
  // These store what the user types into the input fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // This stores error messages (like "Passwords do not match") so we can show them to the user
  const [error, setError] = useState('');

  // --- FORM SUBMISSION LOGIC ---
  // This function runs when the user clicks the "Sign up" button
  const handleSubmit = async (e) => {
    // Prevents the page from refreshing automatically on form submit
    e.preventDefault();
    
    //  Validation - Check if any fields are empty
    if (!email || !password || !confirmPassword) {
      return setError('Please fill in all fields.');
    }
    
    // Validation - Make sure the user didn't mistype their password
    if (password !== confirmPassword) {
      return setError('Passwords do not match.');
    }

    try {
      // Clear any previous errors before trying to sign up
      setError('');
      
      //  Call Firebase to securely create the user account
      await createUserWithEmailAndPassword(auth, email, password);
      
      //  Log success message to the console
      console.log('User has successfully signed up.');
      
      // Clear the form fields to give visual feedback that it worked
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      
    } catch (err) {
      //  If Firebase throws an error (e.g., email already in use), display it
      setError('Failed to create an account: ' + err.message);
    }
  };

  // --- UI / LAYOUT RENDERING ---
  return (
    
    <div className="position-relative vh-100 bg-white overflow-hidden">
      
      {/* --- BACKGROUND BLUE WAVE ---*/}
      <div 
        className="bg-primary position-absolute top-0 end-0 d-none d-md-block" 
        style={{ 
          width: '45vw', 
          height: '80vh', 
          borderBottomLeftRadius: '100% 70%', 
          zIndex: 0 
        }}
      ></div>

      {/* --- NAVIGATION BAR ---*/}
      <Navbar expand="lg" className="px-4 pt-3 position-absolute w-100" style={{ zIndex: 10 }}>
        <Navbar.Brand href="#home" className="fw-bold text-success fs-4">
          <span role="img" aria-label="logo">♻️</span> MyWebLink
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto rounded px-2">
            <Nav.Link href="#home" className="text-dark">Home</Nav.Link>
            <Nav.Link href="#products" className="text-dark">Products</Nav.Link>
            <Nav.Link href="#about" className="text-dark">About Us</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      {/* --- MAIN FORM CONTAINER --- */}
      <Container className="d-flex flex-column justify-content-center align-items-center h-100 position-relative" style={{ zIndex: 1 }}>
        
        {/* Wrapper to limit how wide the cards can stretch */}
        <div className="w-100" style={{ maxWidth: '400px', marginTop: '50px' }}>
          
          {/* --- SIGNUP CARD --- */}
          <Card className="border-0 shadow-sm p-4 mb-3 rounded-3">
            <Card.Body>
              <h4 className="text-center mb-4 fw-normal text-dark">SignUp</h4>
              
              {/* If there is an error, show this red alert box */}
              {error && <Alert variant="danger">{error}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                
                {/* Email Input Field */}
                <Form.Group className="mb-3" controlId="email">
                  <Form.Control 
                    type="email" 
                    placeholder="Email" 
                    className="bg-light border-0 py-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                {/* Password Input Field */}
                <Form.Group className="mb-3" controlId="password">
                  <Form.Control 
                    type="password" 
                    placeholder="Password"
                    className="bg-light border-0 py-2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                {/* Confirm Password Input Field */}
                <Form.Group className="mb-4" controlId="confirmPassword">
                  <Form.Control 
                    type="password" 
                    placeholder="Confirm Password"
                    className="bg-light border-0 py-2"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                {/* Submit Button  */}
                <Button className="w-100 rounded-pill py-2" variant="primary" type="submit">
                  Sign up
                </Button>
              </Form>
            </Card.Body>
          </Card>

          {/* --- LOGIN LINK CARD --- */}
          <Card className="border shadow-sm rounded-3">
            <Card.Body className="text-center py-3">
              <span className="text-muted">Have an account? </span>
              <a href="/login" className="text-decoration-none text-dark">Login</a>
            </Card.Body>
          </Card>

        </div>
      </Container>
    </div>
  );
}