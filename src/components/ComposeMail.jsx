import React, { useState, useRef } from "react";
import JoditEditor from 'jodit-react';
import { Form, Button, Container } from 'react-bootstrap';

export default function ComposeMail() {
    const editor = useRef(null);
    const [content, setContent] = useState('');
    const [to, setTo] = useState('');
    const [subject, setSubject] = useState('');

    const sendEmail = async () => {
        const loggedInEmail = localStorage.getItem('email');
        if (!loggedInEmail || loggedInEmail === "null") {
            alert("You are not logged in!");
            return;
        }

        const senderEmail = loggedInEmail.replace(/[@.]/g, "");
        const mailData = { 
            to, 
            subject, 
            content, 
            sender: loggedInEmail // Now correctly captures the email
        };

        try {  
            // POST to Receiver
            await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${to.replace(/[@.]/g, "")}/inbox.json`, {
                method: 'POST',
                body: JSON.stringify(mailData)
            });

            // POST to Sender
            await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${senderEmail}/sentbox.json`, {
                method: 'POST',
                body: JSON.stringify(mailData)
            });

            alert('Email sent successfully');
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <Container className="mt-4">
            <Form.Control placeholder="To" className="mb-2" onChange={(e) => setTo(e.target.value)} />
            <Form.Control placeholder="Subject" className="mb-2" onChange={(e) => setSubject(e.target.value)} />
            <JoditEditor ref={editor} value={content} onChange={newContent => setContent(newContent)} />
            <Button className="mt-3" onClick={sendEmail}>Send</Button>
        </Container>
    );
}