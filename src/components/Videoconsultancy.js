import React from 'react';
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const Videoconsultancy = () => {
  const containerStyle = {
    marginTop: '-100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    textAlign: 'justify',
    flexDirection: 'row',
  };

  const imageStyle = {
    marginLeft: '20px',
    marginTop:'40px',
    maxWidth: '50%',
    height: '600px',
  };

  const textStyle = {
    lineHeight: '1.6',
    fontSize: '16px',
    maxWidth: '50%',
    color: 'black',
  };

  const mobileContainerStyle = {
    ...containerStyle,
    flexDirection: 'column',
    alignItems: 'center',
  };

  const mobileImageStyle = {
    ...imageStyle,
    marginLeft: '0',
    maxWidth: '100%',
    marginBottom: '20px',
  };

  const mobileTextStyle = {
    ...textStyle,
    maxWidth: '100%',
    textAlign: 'center',
  };

  const titleStyle = {
    marginTop: '-50px',
  };

  const pageHeaderStyle = {
    fontFamily: 'Circular',
  };

  // Determine if the view is mobile
  const isMobileView = window.innerWidth < 768;

  return (
    <div>
      <div className="page-headervideo">
        <div className="container resposnive_breadmcrum">
          <div className="row">
            <div className="col-12" style={pageHeaderStyle}>
              <h2>Video-Consultation</h2>
            </div>
            <div className="col-12" style={pageHeaderStyle}>
              <a href="/">Home</a>
              <a href="/Videoconsultancy"><MdKeyboardDoubleArrowRight />Video-Consultation</a>
            </div>
          </div>
        </div>
      </div>
      <div style={isMobileView ? mobileContainerStyle : containerStyle}>
        <img src="./VideoConsultancy.jpg" alt="AnantaSaukhyam" style={isMobileView ? mobileImageStyle : imageStyle} />
        <div style={isMobileView ? mobileTextStyle : textStyle}>
          <h1 style={titleStyle}>Tele - Consultations</h1><br />
          <p>
            AnantaSaukhyam presents Tele-Holistic Consultations, a pioneering video consultancy services that empowers you to experience infinite wellness from anywhere. Transcending geographical barriers, our remote consultations provide convenient access to our multidisciplinary team of experts, offering seamless integration of Acupuncture, Pressure Therapy, Counseling, Diet & Lifestyle guidance, Yoga Therapy, Ayurveda, and Homeopathy.
          </p>
          <p>
            Unlock your highest potential and lead a life of quality through personalized virtual sessions tailored to your unique needs. Embrace the transformative power of Tele-Holistic Consultations, where the essence of AnantaSaukhyam's vision – Health for All – is brought directly to you, enabling you to explore the boundless realms of holistic well-being from the comfort of your personal space.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Videoconsultancy;

