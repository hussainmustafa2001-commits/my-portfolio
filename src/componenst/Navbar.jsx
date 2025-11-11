import { useState, useEffect } from "react";
import "./Navbar.css";
import portfolioInfo from "../data/portfolioInfo";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "contact"];
      const scrollPosition = window.scrollY + 150;

      let currentSection = "home"; // Default to home

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            currentSection = section;
            break;
          }
        }
      }

      setActiveLink(currentSection);
    };

    // Handle hash changes (when clicking nav links)
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setActiveLink(hash);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleHashChange);

    // Initial check
    handleHashChange();
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <div className="navbar">
      <div className="nav-left">
        <h2>
          <span className="bracket">{"< "}</span>
          {portfolioInfo.name}
          <span className="bracket">{" />"}</span>
        </h2>
      </div>
      <div className="nav-right">
        <a href="#home" className={activeLink === "home" ? "active" : ""}>
          Home
        </a>
        <a href="#about" className={activeLink === "about" ? "active" : ""}>
          About
        </a>
        <a
          href="#projects"
          className={activeLink === "projects" ? "active" : ""}
        >
          Projects
        </a>
        <a href="#contact" className={activeLink === "contact" ? "active" : ""}>
          Contact
        </a>
      </div>
    </div>
  );
};

export default Navbar;
