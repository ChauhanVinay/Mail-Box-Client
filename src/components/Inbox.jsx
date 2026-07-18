import { useEffect, useState } from "react";
import { Button, Container, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Inbox() {
    const [mails, setMails] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMails = async () => {
            const rawEmail = localStorage.getItem('email');
            if (!rawEmail) return;

            const userEmail = rawEmail.replace(/[@.]/g, "");
            try {
                const response = await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/inbox.json`);
                const data = await response.json();

                if (data) {
                    const loadedMails = Object.keys(data).map(key => ({
                        id: key,
                        ...data[key]
                    }));
                    setMails(loadedMails);
                }
            } catch (error) {
                console.error("Error fetching mails:", error);
            }
        };
        fetchMails();
    }, []);

    return (
        <Container className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>Inbox</h3>
                <Button variant="primary" onClick={() => navigate('/compose')}>Compose</Button>
            </div>

            <ListGroup>
                {mails.length > 0 ? (
                    mails.map(mail => (
                        <ListGroup.Item key={mail.id} className="d-flex align-items-center">
                            <div style={{ width: "200px", fontWeight: "bold" }}>{mail.sender || "Unknown"}</div>
                            <div style={{ flex: 1 }}>
                                <strong>{mail.subject}</strong> 
                                <span className="text-muted" style={{ marginLeft: "10px" }}>
                                    {mail.content ? mail.content.replace(/<[^>]*>?/gm, '').substring(0, 40) : ""}...
                                </span>
                            </div>
                        </ListGroup.Item>
                    ))
                ) : (
                    <p>No new mails</p>
                )}
            </ListGroup>
        </Container>
    );
}