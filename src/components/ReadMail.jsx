import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Container, Button, Card, Spinner } from 'react-bootstrap';

export default function ReadMail() {
    const { state } = useLocation();
    const { id } = useParams();
    const navigate = useNavigate();
    const [mail, setMail] = useState(state?.mail || null);
    const [loading, setLoading] = useState(!state?.mail);

    useEffect(() => {
        if (mail) return; // already have it from navigation state

        const fetchMail = async () => {
            const rawEmail = localStorage.getItem('email');
            if (!rawEmail) { setLoading(false); return; }
            const userEmail = rawEmail.replace(/[@.]/g, "");

            try {
                const res = await fetch(
                    `https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/inbox/${id}.json`
                );
                const data = await res.json();
                if (data) setMail({ id, ...data });
            } catch (err) {
                console.error("Error fetching mail:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMail();
    }, [id, mail]);

    if (loading) {
        return <Container className="mt-4 text-center"><Spinner animation="border" /></Container>;
    }

    if (!mail) {
        return (
            <Container className="mt-4">
                <p>Mail not found.</p>
                <Button onClick={() => navigate('/inbox')}>Back to Inbox</Button>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <Button variant="outline-primary" onClick={() => navigate('/inbox')} className="mb-3">
                &larr; Back
            </Button>
            <Card className="p-4">
                <h3>{mail.subject}</h3>
                <p><strong>From:</strong> {mail.sender}</p>
                <hr />
                <div dangerouslySetInnerHTML={{ __html: mail.content }} />
            </Card>
        </Container>
    );
}