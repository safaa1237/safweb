import "../styles/cv.scss";
import HeroSection from "../components/HeroSection";
import ProfileSkills from "../components/ProfileSkills";
import code1 from "../assets/code1.png";
import code2 from "../assets/code2.jpeg";
import code3 from "../assets/code3.png";
import code4 from "../assets/code4.jpeg";
import ImageTextGrid from "../components/ImageTextGrid";
import TextImageGrid from "../components/TextImageGrid";

const imageTexts = [
  {
    heading: "CHECK24 - FULLSTACK SOFTWARE ENGINEER",
    text: `Designed and developed CRM microservices and backend integrations improving scheduling workflows and customer operations.
- Worked with event-driven communication patterns using SSE and Redis-based pub/sub to ensure low-latency data synchronization across distributed microservices.
- Implemented production-grade monitoring, alerting, and logging (Grafana, Prometheus, Loki), improving incident detection and resolution times.`,
    imageSource: code1,
  },
  {
    heading: "EMAX - SOFTWARE ENGINEER",
    text: `Built high-performance web scrapers using Puppeteer with integrated data storage in MongoDB and Redshift.`,
    imageSource: code2,
  },
];

const textImages = [
  {
    heading: "NORWEGIAN REFUGEE COUNCIL - SOFTWARE ENGINEER",
    text: `Developed a payment scheduling and donation management platform used by 5,000+ donors monthly, reducing manual payment overhead.
- Built dashboards and monitoring tools for donor analytics, improving operational visibility for internal teams.
- Integrated secure payment workflows using Stripe and PayPal.`,
    imageSource: code3,
  },
  {
    heading: "FARO TECHNOLOGIES - SOFTWARE ENGINEER",
    text: `Sole developer of a benchmarking desktop application using C++, Electron, and Vue.js. Enhanced application reliability and UI responsiveness.`,
    imageSource: code4,
  },
];

const Cv: React.FC = () => {
  return (
    <div className="cvWrapper">
      <HeroSection />
      <ProfileSkills />
      <h2 className="sectionTitle">Experience:</h2>
      <div className="gridContainer">
        {imageTexts.map((imageText, i) => (
          <div>
            <ImageTextGrid imageText={imageText} />
            <TextImageGrid imageText={textImages[i]} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cv;
