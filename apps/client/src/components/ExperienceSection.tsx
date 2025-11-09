import { motion } from "framer-motion";
import { fadeInUp } from "../utils/variables";
import "../styles/cv.scss";

const ExperienceSection = () => {
    const experiences = [
        {
            year: "2023 – Present",
            title: "Software Engineer",
            company: "CHECK24",
            description:
                "Designed and developed Spring Boot Microservices CRM interfaces and backend integrations to enhance scheduling workflows and customer management. Built a real-time synchronization service using Redis and SSE. Implemented observability and monitoring tools (Grafana, Prometheus) that reduced incident resolution time by 25%.",
        },
        {
            year: "2021 – 2023",
            title: "Software Engineer",
            company: "Norwegian Refugee Council",
            description: "Developed payment scheduling and donation management systems using Stripe and PayPal APIs. Built dashboards and real-time monitoring tools for donor analytics.",
        },
        {
            year: "2020 – 2021",
            title: "Software Engineer Intern",
            company: "BOSCH",
            description: "Built mobile and desktop apps for RFID-based inventory management (C#, MySQL). Improved internal UX and documentation standards across teams.",
        },
    ];

    return (
        <motion.section className="section text-left" variants={fadeInUp} initial="hidden" whileInView="visible">
            <h2 className="section-title mb-6">Experience</h2>
            <div className="space-y-6">
                {experiences.map((exp, i) => (
                    <motion.div key={i} className="border-b border-gray-300 pb-4" variants={fadeInUp}>
                        <h3 className="font-bold text-darkGreen">{exp.year}</h3>
                        <p className="text-darkGrey">
                            <strong>{exp.title}</strong> – {exp.company}
                        </p>
                        <p className="text-sm text-gray-600 mt-2">{exp.description}</p>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default ExperienceSection;
