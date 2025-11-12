import "../styles/cv.scss";
import HeroSection from "../components/HeroSection";
import ProfileSkills from "../components/ProfileSkills";

const Cv = () => {
  return (
    <div className="cvWrapper">
      <HeroSection />
      <ProfileSkills />
    </div>
  );
};

export default Cv;
