import { motion } from "framer-motion";
import { fadeInUp } from "../utils/variables";
import "../styles/cv.scss";

const AboutSection = () => {
    return (
        <motion.section className="section text-center" variants={fadeInUp} initial="hidden" whileInView="visible">
            <h2 className="section-title">Hello! I'm Rachel</h2>
            <p>
                I'm a paragraph. Click here to add your own text and edit me. It's easy. Just click "Edit Text" to add your own content and make changes to the font. I'm a great place for you to tell
                a story and let your users know a little more about you.
            </p>
        </motion.section>
    );
};

export default AboutSection;
