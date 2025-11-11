import portfolioInfo from "../data/portfolioInfo";
import "./About.css";

function About() {
  return (
    <div id="about" className="about-container">
      <div className="watermark">&lt;/&gt;</div>
      <h1>About Me</h1>
      <p className="about-subtitle">
        Here you will find more information about me, what I do, and my current
        skills mostly in terms of programming and technology
      </p>
      <div className="about-content">
        <div className="about-left">
          <h2>Get to know me!</h2>
          <p>
            I'm <strong>Md Mustafa Hossain</strong>, a BCA student and aspiring
            Frontend Developer passionate about crafting interactive and modern
            web experiences. I focus on writing clean, efficient code while
            continuously learning new tools and technologies like React and
            JavaScript to improve my skills every day.
          </p>
        </div>

        <div className="about-right">
          <h2>My Skills</h2>
          <div className="skills-grid">
            {portfolioInfo.skills.map((skill, index) => (
              <div key={index} className="skill-box">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
