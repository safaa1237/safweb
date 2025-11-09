import { motion } from "framer-motion";
import { fadeInUp } from "../utils/variables";
import unigirl from "../assets/studygirl.png";
import "../styles/cv.scss";

const EducationSection = () => {
    const educations = [
        { year: "2015-2017", degree: "Master's Degree", school: "Law School" },
        { year: "2011-2014", degree: "+Bachelor's Degree", school: "University" },
    ];

    return (
        <motion.section className="section" variants={fadeInUp} initial="hidden" whileInView="visible">
            <h2 className="section-title">Education</h2>
            <div className="grid sm:grid-cols-2 text-center">
                {educations.map((edu, i) => (
                    <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
                        <img className="size-12 shrink-0 rounded-full object-cover" src={unigirl} alt="uni Logo" />
                        <div>
                            <div className="text-xl font-medium text-black">ChitChat</div>
                            <p className="text-gray-500 dark:text-gray-400">You have a new message!</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.section>
    );
};

export default EducationSection;
