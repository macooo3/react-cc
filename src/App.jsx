import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Posts from "./pages/Posts.jsx";
import Nav from "./components/Nav.jsx";
import Counter from "./components/Counter.jsx";
import Userz from "./pages/Username.jsx";


function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<Userz />} />
      </Routes>
    </Router>
  );
}

export default App;
