import portfolioInfo from "../data/portfolioInfo";
import "./Home.css";

function Home() {
  return (
    <div id="home" className="home-container">
      <div className="content-container">
        <h2>Hey I'm</h2>
        <h1 className="heroName">
          Md <span>M</span>ustafa Hossain
        </h1>
        <p className="heroRole">{portfolioInfo.role}</p>
        <p className="heroInto">{portfolioInfo.intro}</p>
        <div className="btn-container">
          <button className="exploreBtn">Explore</button>
          <button className="hireMeBtn">Hire me</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
