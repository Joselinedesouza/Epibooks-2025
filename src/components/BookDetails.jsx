import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Col, Row, Spinner } from "react-bootstrap";
import AddComment from "./AddComment";

const TOKEN =
  "Bearer  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTVlODBlMDc5Y2FkZTAwMTU1ZDI1MDkiLCJpYXQiOjE3Njc4MDEwNTYsImV4cCI6MTc2OTAxMDY1Nn0.SoqwXNewTP9XdsfzlGScT8hmTACQTU84eJHX-OzClKw";
export default function BookDetails({ books }) {
  const { asin } = useParams();
  const navigate = useNavigate();

  const book = books.find((b) => b.asin === asin);

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadComments = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${asin}`,
        { headers: { Authorization: TOKEN } }
      );
      if (!res.ok) throw new Error(`Errore ${res.status}`);
      setComments(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Errore");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (asin) loadComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asin]);

  if (!book) return <Alert variant="warning">Libro non trovato</Alert>;

  return (
    <div className="py-4">
      <Button
        variant="secondary"
        className="mb-3"
        onClick={() => navigate("/")}
      >
        ← Torna alla lista
      </Button>

      <Row className="g-4">
        <Col md={5}>
          <Card>
            <Card.Img variant="top" src={book.img} />
            <Card.Body>
              <Card.Title>{book.title}</Card.Title>
              <Card.Text className="text-muted">{book.category}</Card.Text>
              <Card.Text>€ {book.price}</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={7}>
          <h4>Recensioni</h4>

          {/* ✅ dopo invio ricarica recensioni */}
          <AddComment asin={asin} onCommentAdded={loadComments} />

          {loading && <Spinner animation="border" />}
          {error && (
            <Alert variant="danger" className="mt-2">
              {error}
            </Alert>
          )}

          {!loading && !error && comments.length === 0 && (
            <p className="text-muted mt-2">Nessuna recensione.</p>
          )}

          {comments.map((c) => (
            <Card key={c._id} className="mt-2">
              <Card.Body>
                <Card.Text className="mb-1">{c.comment}</Card.Text>
                <small className="text-muted">Voto: {c.rate}/5</small>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </div>
  );
}
