const SECTION_DATA = [
    {
        title: "Skills",
        content: (
            <ul className="space-y-2">
                <li>Node.js</li>
                <li>C#</li>
                <li>MySQL</li>
                <li>TypeScript</li>
                <li>JavaScript</li>
                <li>React</li>
                <li>HUGO</li>
                <li>Markdown</li>
                <li>Team Leader</li>
                <li>Agile</li>
                <li>C2 English</li>
            </ul>
        ),
    },
    {
        title: "Education",
        content: (
            <ul className="space-y-2">
                <li>AP Hogeschool Antwerpen</li>
                <li>Thomas More Geel</li>
            </ul>
        ),
    },
    {
        title: "Personal",
        content: (
            <ul className="space-y-2">
                <li>Music listening and playing</li>
                <li>Staying fit and healthy</li>
                <li>Meeting with and keeping contact with international friends.</li>

            </ul>
        ),
    },
    {
        title: "Future",
        content: (
            <ul className="space-y-2">
                <li>After doing my Erasmus internship in Portugal, I'm very interested in working and living abroad, especially because I really enjoy working with people from different cultures.</li>
                <li>Due to the uncertain job market, I'm exploring the possibility of doing a Master's degree abroad to potentially work in research into AI, as a career in coding seems less likely than ever.</li>
            </ul>
        ),
    },
]

const AboutSection = () => {
    return (
        <section id="about" className="py-12 px-4">
            <div className="max-w-6xl mx-auto text-center">
                <div className="mb-16 max-w-3xl mx-auto">
                    <h2 className="text-4xl font-bold mb-6 text-emerald-500">About Me</h2>
                    <p className="text-lg lg:text-xl text-default-600 leading-relaxed">
                        I am a student at Thomas More in Geel, Belgium. I have a great interest in full-stack programming. Choosing to further my studies into AI after graduating as a programmer was a natural follow-up that aligned well with my interests in the future of IT.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {SECTION_DATA.map((section, index) => (
                        <div 
                            key={index} 
                            className="p-8 rounded-3xl border-2 border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/30 dark:bg-emerald-900/10 hover:border-emerald-400 transition-all duration-300 flex flex-col items-center text-center"
                        >
                            <h3 className="text-2xl font-bold mb-6 text-emerald-600 dark:text-emerald-400">
                                {section.title}
                            </h3>
                            <div className="text-default-700 dark:text-default-400 text-lg">
                                {section.content}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
