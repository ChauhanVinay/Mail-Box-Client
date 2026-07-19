import { useEffect } from "react";
import { Badge, Container, ListGroup } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { setInbox, markRead } from "../store/mailSlice";
import { useNavigate } from "react-router-dom";

export default function Inbox() {
    const dispatch = useDispatch();
    const mails = useSelector(state => state.mail.inbox);
    const navigate = useNavigate();

    // Calculate unread count safely
    const unreadCount = mails.filter(mail => !mail.read).length;

    useEffect(() => {
        const fetchMails = async () => {
            const rawEmail = localStorage.getItem('email');
            if (!rawEmail) return;

            const userEmail = rawEmail.replace(/[@.]/g, "");
            try {
                const res = await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/inbox.json`);
                const data = await res.json();
                    console.log("Raw inbox data:", data); 

                if (data) {
                    // Extract data and ensure we capture the Firebase key as 'id'
                    const loaded = Object.entries(data).map(([key, value]) => ({
                        id: key,
                        ...value
                    }));
                    dispatch(setInbox(loaded));
                } else {
                    dispatch(setInbox([]));
                }
            } catch (error) {
                console.error("Error fetching mails:", error);
            }
        };
        fetchMails();
    }, [dispatch]);

    const handleRead = async (mail) => {
        if (!mail || !mail.id) return;

        // Update UI + navigate immediately for responsiveness
        dispatch(markRead(mail.id));
        navigate(`/mail/${mail.id}`, { state: { mail: { ...mail, read: true } } });

        // Persist to Firebase in the background
        const userEmail = localStorage.getItem('email').replace(/[@.]/g, "");
        try {
            const res = await fetch(
                `https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/inbox/${mail.id}.json`,
                {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ read: true })
                }
            );
            if (!res.ok) {
                console.error('Failed to persist read status:', res.status, await res.text());
            }
        } catch (error) {
            console.error("Error marking mail as read:", error);
        }
    };

    return (
        <Container className="mt-4">
            <h3>Inbox <Badge bg="secondary">{unreadCount} Unread</Badge></h3>
            <ListGroup>
                {mails.length > 0 ? (
                    mails.map(mail => (
                        <ListGroup.Item key={mail.id} onClick={() => handleRead(mail)} style={{ cursor: 'pointer' }}>
                            {!mail.read && <span style={{ color: 'blue', marginRight: '10px' }}>●</span>}
                            <strong>{mail.sender || "Unknown"}</strong> - {mail.subject || "(No Subject)"}
                        </ListGroup.Item>
                    ))
                ) : (
                    <p>No new mails</p>
                )}
            </ListGroup>
        </Container>
    );
}