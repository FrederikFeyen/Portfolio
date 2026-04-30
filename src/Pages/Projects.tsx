
import  { useState, useRef } from "react";
import ProjectCard from '../Components/ProjectCard.tsx'
import ProjectTag from '../Components/ProjectTag.tsx'
import { motion, useInView } from "framer-motion";
import Pokemon from '../assets/images/pokemon.png';
import Mgt from '../assets/images/Mgt.png';
import Task from '../assets/images/Task.png';
import SEPSI from '../assets/images/SEPSI.png';
import Andersons from '../assets/Images/andersons.png';
import Gym from '../assets/Images/gym.png';
import LST2Report from '../assets/Documents/LST2 Analysis and Design Report EN.pdf';

const projectsData = [
    {
        id: 6,
        title: "Laravel Gym Management App",
        description: "A full-featured management platform built with Laravel. This multi-role application serves gym members, coaches, and administrators. It handles complex workflows for appointment scheduling, personalized nutrition plans, and training coaching, streamlining the entire gym experience.",
        image: Gym,
        tag: ["All", "Web"],
        gitUrl: ""
    },
    {
        id: 5,
        title: "Andersons Scheduling System",
        description: "A comprehensive analysis and design for an internal scheduling application. This project involved extensive requirements gathering and system modelling to streamline household tasks, meal planning, and event coordination. The report covers use-case analysis, detailed data modelling, and architectural design.",
        image: Andersons,
        tag: ["All", "Design"],
        gitUrl: LST2Report
    },
    {
        id: 4,
        title: "SEPSI-LAB Academic Site",
        description: "A high-performance static website engineered for an academic research group using the Hugo framework. Leverages a data-driven approach (YAML/Markdown) to manage research members, publications, and project portfolios with a focus on SEO and speed.",
        image: SEPSI,
        tag: ["All", "Web"],
        gitUrl: "https://github.com/FrederikFeyen/academictest"
    },
    {
        id: 1,
        title: "Pokémon & Electronics Scraper",
        description: "A robust web automation tool built with Node.js and Puppeteer. Originally designed for Pokémon cards, it evolved into a multi-purpose scraper for tracking inventory and pricing of high-demand electronics like laptops and consoles. Features dynamic content handling and structured JSON output.",
        image: Pokemon,
        tag: ["All", "Web"],
        gitUrl: "https://github.com/FrederikFeyen/Pokemon",
    },
    {
        id: 2,
        title: "MTG Database Platform",
        description: "A full-stack web application for Magic: The Gathering enthusiasts. Built with TypeScript, Express, and EJS, it manages a complex card database with a focus on type safety and scalable backend architecture. Features a responsive UI for searching and viewing card data.",
        image: Mgt,
        tag: ["All", "Web"],
        gitUrl: "https://github.com/JensHattas/MTG",
    },
    {
        id: 3,
        title: ".NET Enterprise Task Tracker",
        description: "A sophisticated WPF desktop application using the .NET ecosystem. Features a modular Data Access Layer (DAL) for SQL Server integration, a clean relational database schema, and integrated unit testing to ensure software quality and data integrity.",
        image: Task,
        tag: ["All", ".Net"],
        gitUrl: "https://github.com/FrederikFeyen/.Net-project",
    }
];

const ProjectsSection = () => {
    const [tag, setTag] = useState("All");
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const handleTagChange = (newTag: string) => {
        setTag(newTag);
    };

    const filteredProjects = projectsData.filter((project) =>
        project.tag.includes(tag)
    );

    const cardVariants = {
        initial: { y: 50, opacity: 0 },
        animate: { y: 0, opacity: 1 },
    };

    return (
        <section id="projects">
            <h2 className="text-center text-4xl font-bold  mt-4 mb-8 md:mb-12">
                My Projects
            </h2>
            <div className=" flex flex-row justify-center items-center gap-2 py-6">
                <ProjectTag
                    onClick={handleTagChange}
                    name="All"
                    isSelected={tag === "All"}
                />
                <ProjectTag
                    onClick={handleTagChange}
                    name="Web"
                    isSelected={tag === "Web"}
                />
                <ProjectTag
                    onClick={handleTagChange}
                    name=".Net"
                    isSelected={tag === ".Net"}
                />
                <ProjectTag
                    onClick={handleTagChange}
                    name="Design"
                    isSelected={tag === "Design"}
                />
            </div>
            <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
                {filteredProjects.map((project, index) => (
                    <motion.li
                        key={index}
                        variants={cardVariants}
                        initial="initial"
                        animate={isInView ? "animate" : "initial"}
                        transition={{ duration: 0.3, delay: index * 0.4 }}
                    >
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            imgUrl={project.image}
                            gitUrl={project.gitUrl}

                        />
                    </motion.li>
                ))}
            </ul>
        </section>
    );
};

export default ProjectsSection;