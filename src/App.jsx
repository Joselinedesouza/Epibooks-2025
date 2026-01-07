import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";

import MyNav from "./components/MyNav";
import MyFooter from "./components/MyFooter";
import Welcome from "./components/Welcome";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";

import fantasy from "./data/fantasy.json";

function App() {
  return (
    <BrowserRouter>
      <MyNav />

      <Container fluid>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Welcome />
                <BookList books={fantasy} />
              </>
            }
          />

          {/* ✅ pagina dettaglio: solo 1 libro */}
          <Route path="/book/:asin" element={<BookDetails books={fantasy} />} />
        </Routes>
      </Container>

      <MyFooter />
    </BrowserRouter>
  );
}

export default App;
