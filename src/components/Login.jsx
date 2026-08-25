import React, { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./Firebase";

export default function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            //Clear any of the Previous Error
            setError('');  

            //Firebase Login
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
      //Store the token
      const token = await userCredential.user.getIdToken();
      localStorage.setItem('token', token);

      localStorage.setItem('email', email);

      // Redirect to the "Welcome" Screen
      window.location.href = "/welcome";
        } catch (err) {
            //Alert on wrong Credentials
            setError("Invalid Email or password");
        }
    };

    return (
  <Container className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div style={{ width: '100%', maxWidth: '400px' }}>
        
        {/* Login Card */}
        <Card className="border-0 shadow-sm p-4 rounded-3">
          <Card.Body>
            <h4 className="text-center mb-4">Login</h4>
            
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Control 
                  type="email" 
                  placeholder="Email" 
                  className="bg-dark text-white border-0 py-2" 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Control 
                  type="password" 
                  placeholder="Password" 
                  className="bg-dark text-white border-0 py-2" 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
              </Form.Group>
              
              <Button type="submit" className="w-100 rounded-pill py-2 mb-3" variant="primary">
                Login
              </Button>
              
              <div className="text-center">
                <a href="/forgot-password" style={{ fontSize: '0.85rem' }}>Forgot password</a>
              </div>
            </Form>
          </Card.Body>
        </Card>

        {/* Signup Link */}
        <Card className="border shadow-sm mt-3 rounded-3">
          <Card.Body className="text-center py-3">
            <span className="text-muted">Don't have an account? </span>
            <a href="/signup" className="text-decoration-none">Sign up</a>
          </Card.Body>
        </Card>

      </div>
    </Container>
  );
};