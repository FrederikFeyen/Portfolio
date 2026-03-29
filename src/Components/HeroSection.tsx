import { FunctionComponent } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Button, Image } from '@nextui-org/react';
import { NavLink } from 'react-router-dom';
import profilePhoto from '../assets/images/IMG-20230121-WA0029.jpg';
import CV from '../assets/Documents/FeyenFrederik_CV_International.pdf';

interface HeroSectionProps {
    showDownloadButton?: boolean;
}

const HeroSection: FunctionComponent<HeroSectionProps> = ({ showDownloadButton }) => {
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
        <div className="">
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="col-span-7 place-self-center sm:text-center">
                    <span className="mb-4 text-4xl lg:text-6xl font-extrabold"> Hi, I'm {''}
                        <TypeAnimation
                            sequence={['Frederik', 1000, 'Web Developer', 1000, 'Programmer', 1000]}
                            wrapper="span"
                            speed={25}
                            repeat={Infinity}
                        />
                    </span>
                    <p className="text-lg lg:text:xl">Welcome on my portfolio site! Feel free to have a look around and <NavLink to={"/Contact"} className="underline">
                        contact me here
                    </NavLink> with any questions. </p>
                    {showDownloadButton && (
                        <div className="flex flex-row flex-wrap justify-center">
                            <Button className="px-6 py-3 rounded-full m-2" onClick={downloadFile}>Download CV</Button>
                            <NavLink to="/ViewCV">
                                <Button className="px-6 py-3 rounded-full m-2">View CV</Button>
                            </NavLink>
                        </div>
                    )}
                </div>
                <div className="col-span-5 place-self-center">
                    <div>
                        <Image
                            src={profilePhoto}
                            alt="My Profile Picture"
                            width={300}
                            height={300}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
