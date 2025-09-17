import "./Hero.css";
import hand_icon from "../Assets/wave (1).png";
import arrow_icon from "../Assets/right-arrow.png";
import hero_icon from "../Assets/pngegg.png";
const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>neew arrsd nly</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} />
          </div>
          <p>collections</p>
          <p> for evrey one</p>
        </div>
        <div className="hero-latest-btn">
          <div>latest collections</div>
          <img src={arrow_icon} />
        </div>
      </div>
      <div className="hero-right">
        <img src={hero_icon} />
      </div>
    </div>
  );
};

export default Hero;
