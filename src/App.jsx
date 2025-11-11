import Home from "./pages/Home.jsx";
import About from "./componenst/About.jsx";
import Projects from "./componenst/Projects.jsx";
import Contact from "./componenst/Contact.jsx";
import Navbar from "./componenst/Navbar.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
