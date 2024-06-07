"use client";
import  { useTransition, useState } from "react";

import TabButton from "./TabButton";
import {Image} from '@nextui-org/react'
import Setup from '../assets/images/setup.jpg'

const TAB_DATA = [
    {
        title: "Skills",
        id: "skills",
        content: (
            <ul className="list-disc pl-2">
                <li>Node.js</li>
                <li>C#</li>
                <li>MySQL</li>
                <li>TypeScript</li>
                <li>JavaScript</li>
                <li>React</li>
                <li>HUGO</li>
                <li>Markdown</li>
            </ul>
        ),
    },
    {
        title: "Education",
        id: "education",
        content: (
            <ul className="list-disc pl-2">
                <li>AP Hogeschool Antwerpen</li>
                <li>Thomas More Geel</li>
            </ul>
        ),
    },
    {
        title: "Personal",
        id: "personal",
        content: (
            <ul className="list-disc pl-2">
                <li>Guitar playing</li>
                <li>Computer gaming</li>
                <li>Fitness</li>
            </ul>
        ),

        },
]
const AboutSection = () => {
    const [tab, setTab] = useState("skills");
    const [_, startTransition] = useTransition(); 


    const handleTabChange = (id: string) => {
        startTransition(() => {
          setTab(id);
        });
      };


    return (
        <section  id="about">
            <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
                <Image src={Setup} width={500} height={500}/>
                <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
                    <h2 className="text-4xl font-bold mb-4">About Me</h2>
                    <p className="text-base lg:text-lg">
                        I am a student at Thomas More in Geel, Belgium. I have a great interest in full stack programming. I have experience with C#, SQL, Javascript,
                        Typescript, HTML/CSS, Node.js and Git. I enjoy working in teams and collaborating with others.
                    </p>
                    <div className="flex flex-row justify-start mt-8">
                        <TabButton
                            selectTab={() => handleTabChange("skills")}
                            active={tab === "skills"}
                        >
                            {" "}
                            Skills{" "}
                        </TabButton>
                        <TabButton
                            selectTab={() => handleTabChange("education")}
                            active={tab === "education"}
                        >
                            {" "}
                            Education{" "}
                        </TabButton>
                        <TabButton
                            selectTab={() => handleTabChange("personal")}
                            active={tab === "personal"}
                        >
                            {" "}
                            Personal{" "}
                        </TabButton>
        

                    </div>
                    <div className="mt-8">
                    {TAB_DATA.find((t) => t.id === tab)?.content}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;