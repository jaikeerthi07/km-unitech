import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Offerings from '../components/sections/Offerings';
import Solutions from '../components/sections/Solutions';
import Collaborations from '../components/sections/Collaborations';
import SocialImpact from '../components/sections/SocialImpact';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Founder from '../components/sections/Founder';
import Contact from '../components/sections/Contact';

const Home = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Founder />
                <Offerings />
                <Solutions />
                <Collaborations />
                <SocialImpact />
                <WhyChooseUs />
                <Contact />
            </main>
            <Footer />
        </>
    );
};

export default Home;
