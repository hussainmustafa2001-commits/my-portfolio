import portfolioInfo from "../data/portfolioInfo";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="hero-left">
        <img
          src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f"
          alt="profile"
        />
      </div>
      <div className="hero-right">
        <div className="content-container">
          <h1 className="heroName">{portfolioInfo.name}</h1>
          <p className="heroRole">{portfolioInfo.role}</p>
          <p className="heroInto">{portfolioInfo.intro}</p>
          <div className="btn-container">
            <button className="exploreBtn">Explore</button>
            <button className="hireMeBtn">Hire me</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
