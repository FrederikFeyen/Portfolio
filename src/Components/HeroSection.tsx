import { FunctionComponent } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Button, Image } from '@nextui-org/react';
import { NavLink } from 'react-router-dom';
import profilePhoto from '../assets/images/IMG-20230121-WA0029.jpg';
import CV from '../assets/Documents/FeyenFrederik_CV_International.pdf';

interface HeroSectionProps {
    showDownloadButton?: boolean;
    isHomePage?: boolean;
}

const HeroSection: FunctionComponent<HeroSectionProps> = ({ showDownloadButton, isHomePage = false }) => {
    const downloadFile = () => {
        const cvFile = CV; // CV is imported as a URL string

        // Check if CV is a string
        if (cvFile && typeof cvFile === 'string') {
            try {
                const link = document.createElement('a');
                link.href = cvFile;
                link.setAttribute('download', 'CV_Frederik_Feyen.pdf');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } catch (error) {
                console.error("Error creating download link:", error);
            }
        } else {
            console.error("CV variable is not a valid URL string");
        }
    };

    return (
        <section className={`flex flex-col items-center justify-center ${isHomePage ? 'min-h-[75vh] py-12 lg:py-24' : 'py-8 lg:py-16'}`}>
            <div className="container mx-auto px-4 flex flex-col items-center text-center">
                <div className={`${isHomePage ? 'mb-10' : 'mb-6'}`}>
                    <Image
                        src={profilePhoto}
                        alt="My Profile Picture"
                        width={isHomePage ? 300 : 200}
                        height={isHomePage ? 300 : 200}
                        className="rounded-full shadow-2xl border-4 border-emerald-400"
                    />
                </div>
                
                <div className="max-w-5xl w-full">
                    {/* Title Container with fixed height to prevent jumping */}
                    <div className={`flex flex-col items-center justify-center ${isHomePage ? 'min-h-[160px] md:min-h-[220px]' : 'min-h-[120px] md:min-h-[160px]'} mb-6`}>
                        <h1 className={`font-extrabold tracking-tight ${isHomePage ? 'text-5xl md:text-7xl lg:text-8xl' : 'text-4xl md:text-5xl lg:text-6xl'}`}>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
                                Hi, I'm {''}
                            </span>
                            <br className="md:hidden" />
                            <TypeAnimation
                                sequence={['Frederik', 1000, 'Web Developer', 1000, 'Programmer', 1000]}
                                wrapper="span"
                                speed={25}
                                repeat={Infinity}
                                style={{ display: 'inline-block' }}
                                className="inline-block"
                            />
                        </h1>
                    </div>

                    <p className={`text-default-600 mb-10 leading-relaxed mx-auto max-w-3xl ${isHomePage ? 'text-xl lg:text-3xl' : 'text-lg lg:text-xl'}`}>
                        Welcome on my portfolio site! Feel free to have a look around and <NavLink to={"/Contact"} className="underline font-bold text-emerald-500 hover:text-emerald-600 transition-colors">
                            contact me here
                        </NavLink> with any questions.
                    </p>
                    
                    {showDownloadButton && (
                        <div className="flex flex-row flex-wrap justify-center gap-6">
                            <Button 
                                size="lg" 
                                className="px-8 py-6 rounded-full font-bold bg-emerald-500 text-white shadow-lg hover:bg-emerald-600 transition-all" 
                                onClick={downloadFile}
                            >
                                Download CV
                            </Button>
                            <NavLink to="/ViewCV">
                                <Button 
                                    size="lg" 
                                    variant="bordered"
                                    className="px-8 py-6 rounded-full font-bold border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-50 transition-all"
                                >
                                    View CV
                                </Button>
                            </NavLink>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
