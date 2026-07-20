import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Welcome() {
  return (
    <Container className="mt-4">
      {/* The header matches the "Welcome to Expense Tracker!!!" */}
      <h2 style={{ borderBottom: '1px solid #dee2e6', paddingBottom: '10px' }}>
        Welcome to Expense Tracker!!!
      </h2>
      <Link to="/compose">
        <button>Compose New Mail</button>
      </Link>  
      <Link to="/inbox">
        <button className="ms-2">View Inbox</button>
      </Link>
      <Link to="/sent">
        <button className="ms-2">View SentBox</button>
      </Link>
    </Container>
  );
}