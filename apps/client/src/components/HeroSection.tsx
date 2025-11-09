import { motion } from "framer-motion";
import { fadeInUp } from "../utils/variables";
import "../styles/cv.scss";

const HeroSection = () => {
    return (
        <section className="section bg-white flex flex-col items-center text-center">
            <motion.img
                src="/images/profile.jpg"
                alt="Profile"
                className="w-40 h-40 rounded-full object-cover mb-4 border-4 border-lightGreen"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                variants={fadeInUp}
            />
            <motion.h2 className="text-3xl font-bold text-darkGreen" variants={fadeInUp} initial="hidden" whileInView="visible" transition={{ delay: 0.3, duration: 0.6 }}>
                Rachel Smith
            </motion.h2>
            <p className="text-darkGrey mt-2">Lawyer & Consultant</p>
            <div className="flex gap-4 mt-4">
                <i className="fab fa-linkedin text-coolPurple text-xl"></i>
                <i className="fab fa-github text-coolPurple text-xl"></i>
                <i className="fab fa-twitter text-coolPurple text-xl"></i>
            </div>
        </section>
    );
};

export default HeroSection;
