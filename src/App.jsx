
import { useState } from 'react';
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './components/SignUp';
import Login from './components/Login';
import  Welcome from './components/Welcome';
import ComposeMail from './components/ComposeMail';
import Inbox from './components/Inbox';
import ReadMail from './components/ReadMail';
import SentBox from './components/SentBox';

function App() {

  return (  
    <>  
     <Router>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<Welcome />} />
      <Route path="/compose" element={<ComposeMail/>} />
      <Route path="/inbox" element={<Inbox/>} />
      <Route path="/mail/:id" element={<ReadMail />} />
      <Route path="/sent" element={<SentBox/>} />

         {/* Redirect default path to Login */}
   <Route path="/" element={<Login />} />
      </Routes>
     </Router>
    </>
  );
}

export default App;
