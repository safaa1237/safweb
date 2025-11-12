import "../styles/herosection.scss";
import heroImage from "../assets/laptops.png";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <div className="text">
          <h1 className="intro">Hello. I am Safaa.</h1>
          <p className="description">
            I'm a <span className="highlight">software engineer</span> living in
            Munich, Germany. Currently I work at{" "}
            <span className="highlight">CHECK24</span>, building modern systems
            that make people's lives easier.
          </p>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Software engineer illustration" />
        </div>{" "}
      </div>
    </section>
  );
};

export default HeroSection;
