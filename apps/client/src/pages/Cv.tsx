import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import ExperienceSection from "../components/ExperienceSection";
import HeroSection from "../components/HeroSection";
import "../styles/cv.scss";

const Cv = () => {
    return (
        <div className="overflow-y-auto">
            <HeroSection />
            <AboutSection />
            <ExperienceSection />
            <EducationSection />
        </div>
    );
};

export default Cv;
