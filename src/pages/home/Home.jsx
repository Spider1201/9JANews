import React from 'react';
import { useRef } from 'react';
import "./home.scss";
import Navbar from '../../components/navbarTop/Navbar.jsx';
import Advert from '../../components/advertTop/Advert.jsx';
import NavbarBottom from '../../components/navbarBottom/NavbarBottom.jsx';
import Hotlinks from '../../components/hotlinks/Hotlinks.jsx';
import MainContent from '../../components/mainContent/MainContent.jsx';
import MainBody from '../../components/mainBody/MainBody.jsx';
import MainBodyTwo from '../../components/mainBodyTwo/MainBodyTwo.jsx';
import MianBodyThree from '../../components/mainBodyThree/MianBodyThree.jsx';
import AudioVideo from '../../components/audioVideo/AudioVideo.jsx';
import AdvertLarge from '../../components/advertLarge/AdvertLarge.jsx';
import MainBodyFour from '../../components/mainBodyFour/MainBodyFour.jsx';
import FoodRecipe from '../../components/foodRecipe/FoodRecipe.jsx';
import PhotoGal from '../../components/photoGal/PhotoGal.jsx';
import Footer from '../../components/footer/Footer.jsx';

const Home = () => {
    const worldNewsRef = useRef(null);

    const scrollToWorldNews = () => {
        worldNewsRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    const TechnologyRef = useRef(null);

    const scrollToTechnology = () => {
        TechnologyRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    const FinanceRef = useRef(null);
    const scrollToFinance = () => {
        FinanceRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    const SportRef = useRef(null);
    const scrollToSport = () => {
        SportRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    const LifeStyleRef = useRef(null);
    const scrollToLifeStyle = () => {
        LifeStyleRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    const EntertainmentRef = useRef(null);
    const scrollToEntertainment = () => {
        EntertainmentRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <div className='home'>
            <div className='homeWrapper'>
                <Navbar />
                <Advert />
                <NavbarBottom
                    scrollToWorldNews={scrollToWorldNews}
                    scrollToTechnology={scrollToTechnology}
                    scrollToFinance={scrollToFinance}
                    scrollToSport={scrollToSport}
                    scrollToLifeStyle={scrollToLifeStyle}
                    scrollToEntertainment={scrollToEntertainment}

                />
                <Hotlinks />
                <MainContent />
                <MainBody worldNewsRef={worldNewsRef} TechnologyRef={TechnologyRef} />
                <MainBodyTwo FinanceRef={FinanceRef} SportRef={SportRef} />
                <MianBodyThree LifeStyleRef={LifeStyleRef}/>
                <AudioVideo />
                <AdvertLarge />
                <MainBodyFour EntertainmentRef={EntertainmentRef} />
                <FoodRecipe />
                <PhotoGal />
                <Footer />
            </div>
        </div>
    )
};

export default Home;