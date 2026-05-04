import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/about" element={<h1>About</h1>} />
        <Route path="/sertifikat" element={<h1>Sertifikat</h1>} />
        <Route path="/pesan" element={<h1>Pesan</h1>} />
      </Routes>
    </Router>
  );
}

export default App;