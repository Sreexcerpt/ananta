import React,{useEffect} from 'react'
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const Counselleing = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scrolls to the top of the page
}, []);

  return (

    <div>
      <div className="page-headercou" >
        <div className="container resposnive_breadmcrum">
          <div className="row">
            <div className="col-12" style={{fontFamily:"Circular"}}>
              <h2 >Counseling</h2>
            </div>
            <div className="col-12" style={{fontFamily:"Circular"}}>
              <a href="/" >Home</a>
              <a href="/counseling" ><MdKeyboardDoubleArrowRight/>Counseling </a>
            </div>
          </div>
        </div>
      </div>

      
      <div className="about wow fadeInUp" data-wow-delay="0.1s"  style={{marginTop:'-10px'}}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6">
              <div >
                <p><br /><br /></p>

              </div>
              <div className=" about wow fadeInUp counselleing" data-wow-delay="0.3s" >
              <img src="img1/councelling.jpg" alt="about" className="move-image counselleing"  />
              </div>
            </div>
            <div className="col-lg-6 col-md-6" >
              <div className="section-header text-left">
                <p>Counseling</p>
                <h2>We Hear You</h2>

              </div>
              <div className="about-text about wow fadeInUp" data-wow-delay="0.6s" style={{marginTop:'-40px'}}>
              <p>                  At <b >AnantaSaukhyam</b>, we understand that maintaining mental and emotional well-being is just as important as physical health. Our  Counseling services are designed to provide you with a safe and supportive environment where you can explore your thoughts, emotions, and life challenges while integrating the principles of yoga for holistic healing.</p>
                  <p>
                 <b>Counseling Sessions are designed to understand the  Individual Nature ( Swabhava).</b>  Helping them to understand their Nature, and qualities & remove the myths of Mind. Developing a balanced Emotional well-being & incorporating it into day-to-day life to reach their highest potential.
                 


                     <br /> <br />
                     <p>
                  <b>At AnantaSaukhyam, we specifically work on concept  reboot, restart, uninstall & install when we are stuck with our past emotions where moving ahead just looks impossible we hear you & help you to reach you're Best Yourself.</b>
                  </p>
                     <p>
                  <b>1. Holistic Approach:</b> Our counseling sessions integrate traditional counseling techniques.
                  </p><p>
                  <b> 2. Experienced Counselors:</b> Our certified counselors have extensive experience in psychology ensuring that you receive expert guidance and support.
                  </p><p>
                  <b>3. Tailored Sessions:</b> We understand that everyone is unique. Our counseling sessions are personalized to address your specific needs, challenges, and goals.
                  </p>
                  </p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Counselleing
