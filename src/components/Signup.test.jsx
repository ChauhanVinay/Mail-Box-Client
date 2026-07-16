import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, test, expect, beforeEach, vi } from 'vitest'; // Added vitest imports
import Signup from './Signup';
import { createUserWithEmailAndPassword } from 'firebase/auth';

// Changed jest.mock to vi.mock
vi.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: vi.fn(),
  getAuth: vi.fn(),
}));

vi.mock('./firebase', () => ({
  auth: {},
}));

describe('Signup Component Tests', () => {
  
  // Clear any previous mock data before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test Case 1: Does the UI render correctly?
  test('1. renders the signup form with all inputs and button', () => {
    render(<Signup />);
    
    // Check if Email, Password, and Confirm Password fields exist
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Confirm Password')).toBeInTheDocument();
    
    // Check if the submit button exists
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  // Test Case 2: Does it let users type into the inputs?
  test('2. updates input values when user types', () => {
    render(<Signup />);
    
    const emailInput = screen.getByPlaceholderText('Email');
    
    // Simulate a user typing into the email field
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    // Check if the field updated correctly
    expect(emailInput.value).toBe('test@example.com');
  });

  // Test Case 3: Does it block submission if fields are empty?
  test('3. shows error if form is submitted with missing fields', async () => {
    render(<Signup />);
    
    const submitButton = screen.getByRole('button', { name: /sign up/i });
    
    // Try to submit without filling out the form
    fireEvent.click(submitButton);
    
    // Check if the mandatory field error appears
    const errorMessage = await screen.findByText('Please fill in all fields.');
    expect(errorMessage).toBeInTheDocument();
  });

  // Test Case 4: Does it catch mismatched passwords?
  test('4. shows error if passwords do not match', async () => {
    render(<Signup />);
    
    // Fill out the form with mismatched passwords
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), { target: { value: 'differentpassword' } });
    
    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: /sign up/i }));
    
    // Check if the password mismatch error appears
    const errorMessage = await screen.findByText('Passwords do not match.');
    expect(errorMessage).toBeInTheDocument();
  });

  // Test Case 5: Does it try to create a user when everything is correct?
  test('5. calls Firebase signup function when fields are valid', async () => {
    render(<Signup />);
    
    // Fill out the form correctly
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), { target: { value: 'password123' } });
    
    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: /sign up/i }));
    
    // Wait for the Firebase function to be called
    await waitFor(() => {
      expect(createUserWithEmailAndPassword).toHaveBeenCalledTimes(1);
    });
  });
});