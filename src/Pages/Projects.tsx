
import  { useState, useRef } from "react";
import ProjectCard from '../Components/ProjectCard.tsx'
import ProjectTag from '../Components/ProjectTag.tsx'
import { motion, useInView } from "framer-motion";

const projectsData = [
    {
        id: 1,
        title: "Pokemon webscraper",
        description: "Basic puppeteer webscraper of a pokemon tradingcard site.",
        image: "src/assets/images/1_qp7yhFTxlyARK2oexqkIzQ.png",
        tag: ["All", "Web"],
        gitUrl: "https://github.com/FrederikFeyen/Pokemon",

    },
    {
        id: 2,
        title: "Magic the gathering",
        description: "First year project of a database website.",
        image: "src/assets/images/Ch47473rs_EN.png",
        tag: ["All", "Web"],
        gitUrl: "https://github.com/JensHattas/MTG",

    },
    {
        id: 3,
        title: ".Net task tracker",
        description: "First school project of 2nd year",
        image: "src/assets/images/e12867389ec302f749704d6c2cca0f7a.png",
        tag: ["All", ".Net"],
        gitUrl: "https://github.com/FrederikFeyen/.Net-project",
    },
    {
        id: 4,
        title: "SEPSI-LAB Website",
        description: "Internschip project",
        image: "src/assets/images/SEPSI.png",
        tag: ["All", "Web"],
        gitUrl: "https://github.com/FrederikFeyen/academictest"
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