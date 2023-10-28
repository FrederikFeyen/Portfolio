import {FunctionComponent} from 'react'
import HeroSection from '../Components/HeroSection.tsx'
import AboutSection from '../Components/AboutSection.tsx'

interface AboutMeProps {

}

const AboutMe: FunctionComponent<AboutMeProps> = () => {
    return (
        <div >
        <HeroSection showDownloadButton={true}/>
        <AboutSection/>
        </div>
    )
}

export default AboutMe
