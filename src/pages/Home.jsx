import Accueil from "../components/Accueil";
import FAQ from "../components/FAQ";
import FeaturesSection from "../components/FeatureSection";
import FonctionnalitesCles from "../components/FonctionnalitésClés";
import HeroSection from "../components/HeroSection";
import Table from "../components/Table";
import TestimonialClient from "../components/TestimonialClient";



const Home = () =>{
    return(
        <div className="overflow-hidden">
           
            <Accueil/>
            <Table/>
            <FonctionnalitesCles/>
            <HeroSection/>
            <FeaturesSection/>
            <TestimonialClient/>
            <FAQ/>
           
        </div>
    )
}

export default Home;