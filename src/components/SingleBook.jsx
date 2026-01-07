import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const SingleBook = ({ book }) => {
  const navigate = useNavigate();

  return (
    <Card
      className="h-100"
      onClick={() => navigate(`/book/${book.asin}`)}
      style={{ cursor: "pointer" }}
    >
      <Card.Img
        variant="top"
        src={book.img}
        style={{ height: "220px", objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title style={{ color: "black" }}>{book.title}</Card.Title>
      </Card.Body>
    </Card>
  );
};

export default SingleBook;
