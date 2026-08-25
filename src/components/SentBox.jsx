
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Container, ListGroup, Button } from "react-bootstrap";
import { setSent, deleteSentMail } from "../store/mailSlice";
import useFetchMails from "../hooks/useFetchMails";

export default function SentBox() {
    const dispatch = useDispatch();
    const sentMails = useSelector(state => state.mail.sent);
    const navigate = useNavigate();


    //reusing the custom hooks for the SentBox
    useFetchMails('sentbox');

    const handleRead = (mail) => {
        navigate(`/mail/${mail.id}`, { state: { mail }});
    };

    const deleteHandler = async (e, id)  => {
        e.stopPropagation();
 const userEmail = localStorage.getItem("email").replace(/[@.]/g, "");

      try {
        const response = await fetch(`https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/sentbox/${id}.json`, {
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