import { useEffect } from "react";
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton1 from './components/ScrollToTopButton1';
import WhatsAppButton1 from './components/WhatsAppButton1';
import Slide from './components/Slide';
import Videoconsultancy from './components/Videoconsultancy';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import BlogDetails from './pages/BlogDetails';
import Consultation from './pages/Consultation';
import Heathylifestle from './pages/Heathylifestle';
import Diet from './pages/Diet';
import Counselleing from './pages/Counselleing';
import Trainingyoga from './pages/Trainingyoga';
import Seminars from './pages/Seminars';
import Stressdeletion from './pages/Stressdeletion';
import Acupenture from './pages/Acupenture';
import Yoga from './pages/Yoga';
import Naturopathy from './pages/Naturopathy';
import DoctorDesc from './pages/DoctorDesc';
import CorparateClinic from './pages/CorparateClinic';
import StaffPage from './pages/StaffTeam';

function App() {
    useEffect(() => {
        const handleScroll = () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 0) {
                navbar?.classList.add('nav-sticky');
            } else {
                navbar?.classList.remove('nav-sticky');
            }
        };

        const handleMouseOver = (e) => {
            const toggle = e.currentTarget.querySelector('.dropdown-toggle');
            toggle?.click();
        };

        const handleMouseOut = (e) => {
            const toggle = e.currentTarget.querySelector('.dropdown-toggle');
            toggle?.click();
            toggle?.blur();
        };

        const toggleNavbarMethod = () => {
            const dropdowns = document.querySelectorAll('.navbar .dropdown');
            if (window.innerWidth > 992) {
                dropdowns.forEach(dropdown => {
                    dropdown.addEventListener('mouseover', handleMouseOver);
                    dropdown.addEventListener('mouseout', handleMouseOut);
                });
            } else {
                dropdowns.forEach(dropdown => {
                    dropdown.removeEventListener('mouseover', handleMouseOver);
                    dropdown.removeEventListener('mouseout', handleMouseOut);
                });
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', toggleNavbarMethod);
        toggleNavbarMethod(); // Initial setup

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', toggleNavbarMethod);
            const dropdowns = document.querySelectorAll('.navbar .dropdown');
            dropdowns.forEach(dropdown => {
                dropdown.removeEventListener('mouseover', handleMouseOver);
                dropdown.removeEventListener('mouseout', handleMouseOut);
            });
        };
    }, []);

    return (
        <>
            <Navbar />
            <ScrollToTop />

            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/services' element={<Services />} />
                <Route path='/gallery' element={<Gallery />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/yoga' element={<Yoga />} />
                <Route path='/BlogDetails' element={<BlogDetails />} />
                <Route path='/consultation' element={<Consultation />} />
                <Route path='/heathylifestyle' element={<Heathylifestle />} />
                <Route path='/diet' element={<Diet />} />
                <Route path='/acupenture' element={<Acupenture />} />
                <Route path='/counselleing' element={<Counselleing />} />
                <Route path='/trainingyoga' element={<Trainingyoga />} />
                <Route path='/seminars' element={<Seminars />} />
                <Route path='/stressdeletion' element={<Stressdeletion />} />
                <Route path='/naturopathy' element={<Naturopathy />} />
                <Route path='/Videoconsultancy' element={<Videoconsultancy />} />
                <Route path='/DoctorsDetails' element={<DoctorDesc />} />
                <Route path='/CorporateClinic' element={<CorparateClinic />} />
                <Route path='/staff' element={<StaffPage />} />
            </Routes>

            <Slide />
            <WhatsAppButton1 />
            <ScrollToTopButton1 />
            <Footer />
        </>
    );
}

export default App;
