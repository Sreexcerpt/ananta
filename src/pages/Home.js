import { useEffect } from 'react'
import Hero from '../components/Hero'
import About from '../components/About';
import Class from '../components/Class';
import Discount from '../components/Discount';
import Blogs from '../components/Blogs';
import 'react-datepicker/dist/react-datepicker.css';
import ReviewSlider from '../components/ReviewSlider';
import TestiMonials from '../pages/TestiMonials'
import Doctorteam from './Doctorteam';


const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0); // Scrolls to the top of the page
    }, []);
    return (
        <>
            <Hero />
            <About />
            <TestiMonials />
            <Doctorteam />
            <Class />
            <Discount />
            <Blogs />
            <ReviewSlider />
        </>
    )
}

export default Home;