import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Container, ListGroup, Button } from "react-bootstrap";
import { setSent, deleteSentMail } from "../store/mailSlice";

export default function SentBox() {
    const dispatch = useDispatch();
    const sentMails = useSelector(state => state.mail.sent);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSentMails = async () => {
            const rawEmail = localStorage.getItem('email');
            if(!rawEmail) return;

            const userEmail = rawEmail.replace(/[@.]/g, "");

            try {

                const res = await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/sentbox.json`);

                const data = await res.json();

                if(data) {
            const loaded = Object.entries(data).map(([key, value]) => ({
                id: key,
                ...value
            }));
              dispatch(setSent(loaded));
                } else {
                    dispatch(setSent([]));
                }
            } catch (error) {
                console.error("Error fetching sent mails:", error);
            }
        };
        fetchSentMails();
    }, [dispatch]);

    const handleRead = (mail) => {
        navigate(`/mail/${mail.id}`, { state: { mail }});
    };

    const deleteHandler = async (e, id)  => {
        e.stopPropagation();
 const userEmail = localStorage.getItem("email").replace(/[@.]/g, "");

      try {
        const response = await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/sent/${id}.json`, {
            method: 'DELETE'
        });

        if(response.ok) {
            dispatch(deleteSentMail(id));
        }
      } catch (error) {
        console.error("Failed to delete sent mail:", error);
      }
    };

    return (
        <Container className="mt-4">
          <h3>Sent Box</h3>
          <ListGroup>
            {sentMails.length > 0 ? (
                sentMails.map(mail => (
                    <ListGroup.Item
                    key={mail.id}
                    onClick={() => handleRead(mail)}
                    style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >

                    <div>
                        <strong>To: {mail.to || "Unknown"}</strong> - {mail.subject || "(No Subject)"}
                    </div>

                    <Button
                     variant="danger"
                     size="sm"
                     onClick={(e) => deleteHandler(e, mail.id)}
                    >
                        Delete
                    </Button>

                    </ListGroup.Item>
                ))
               ) : (
                <p>No sent mails</p>

         )}
          </ListGroup>
              
        </Container>
    );
}