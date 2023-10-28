import {FunctionComponent} from 'react'
import HeroSection from '../Components/HeroSection.tsx'





interface HomeProps {

}

const Home: FunctionComponent<HomeProps> = () => {
    return (
        <div>
            <HeroSection/>
        </div>

    );
}


export default Home
