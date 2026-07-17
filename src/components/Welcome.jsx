import React from 'react';
import { Container } from 'react-bootstrap';

export default function Welcome() {
  return (
    <Container className="mt-4">
      {/* The header matches the "Welcome to Expense Tracker!!!" */}
      <h2 style={{ borderBottom: '1px solid #dee2e6', paddingBottom: '10px' }}>
        Welcome to Expense Tracker!!!
      </h2>
      <p className="text-muted">Logged in as: </p>
    </Container>
  );
}