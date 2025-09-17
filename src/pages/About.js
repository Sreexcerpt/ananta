import React, { useEffect } from "react";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
// import './About.css'
const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scrolls to the top of the page
  }, []);
  return (
    <>
      <div className="page-headera  " >
        <div className="container resposnive_breadmcrum">
          <div className="row">
            <div className="col-12 ">
              <h2 style={{ fontFamily: "Circular" }}>About Us</h2>
            </div>
            <div className="col-12 " style={{ fontFamily: "Circular" }}>
              <a href="/">Home</a>
              <a href="/about"><MdKeyboardDoubleArrowRight />About Us</a>
            </div>
          </div>
        </div>
      </div>

      <div className="about wow fadeInUp abt" data-wow-delay="0.1s"  >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="about1">
                <img
                  src="img/swarna111.jpeg"
                  alt="about"
                  style={{ height: "550px", marginTop: '120px' }}
                />
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div
                className="section-header text-left about wow fadeInUp txt"
                data-wow-delay="0.5s"
              >
                <br />

                <p>Learn About Us</p>
                <h2>Welcome to AnantaSaukhyam</h2>
                <br />
                <h6>
                  Meet our Co-founder/Director{" "}<br />
                  <b>Dr Swarna Gowri M V (BNYS, PGDHHM)</b> - Senior Yoga &
                  Naturopathy Physician
                </h6>
              </div>
              <div
                className="about-text about wow fadeInUp"
                data-wow-delay="0.7s" style={{ marginTop: '-110px', textAlign: 'justify' }}
              >
                <p>
                  <b>Dr Swarna Gowri</b> is Yoga & Naturopathy practitioner since 2003, with over 20 years of experience treating patients using {" "}
                  <b>Naturopathy, Acupuncture, Counselling and Medical Yoga</b>,
                  not only in India, but across the world.


                  She has also worked extensively with corporates to promote and foster employee well-being.

                </p>
                <p>
                  She specializes in treating disorders such as chronic pain, hypertension, diabetes, high cholesterol, PCOS, infertility, Skin disorders, Allergies , Arthritis, sleep disorders among others.
                  Prior to her own practice, Dr Swarna has worked at {"  "}
                  <b>Narayana Hrudayalaya</b>, for 5 years.
                </p>
                <div className="wow fadeInUp" data-wow-delay="0.9s">
                  <p>
                    <b>Vision  - </b>
                    Enabling a Healthy Lifestyle for Individuals and to the Corporate World, Based on Personal Experiences.
                  </p>
                  <p>
                    <b> Mission - </b>
                    Driving a Holistic and Integrated Health Approach to Employee Well-Being by establishing an Integrated Clinic.This clinic addresses the needs of today’s employees through services such as{" "}
                    <b>
                      Acupuncture, Pressure Therapy, Counseling, Diet and Lifestyle Management, Yoga Therapy, Ayurveda, and Homeopathy consultations & treatments.
                    </b>{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div className="about wow fadeInUp about-up k1 " data-wow-delay="0.1s"   >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 col-md-6">
              <div
                className="about-text about wow fadeInUp about-up1"
                data-wow-delay="0.4s"
              >
                <p>
                  Her main working area in the Rehabilitation at Narayana
                  Hrudayalaya her primary focus was 	to counsel the cardiac patients stress management and life style based on the principles of Yoga.<br />       She has also worked as
                  Scientist for a{" "}
                  <b>
                    Research project title: Yoga in patients who undergo CABG –A
                    prospective study.
                  </b>
                </p>
                <p>She has worked as a consultant for</p>
                <p>
                  <ul>
                    <li>Sannidi Specialty Center</li>
                    <li>Kaveri Specialty Nursing Home</li>
                    <li>LH Foundation</li>
                    <li>Musigma</li>
                    <li>Cricinfo as a Corporate Yoga Trainer</li>
                    <li>Texas Instruments</li>
                    <li>Analog Devices</li>
                    <li>Qualcomm India Pvt ltd </li>
                  </ul>
                </p>
                <p>
                  <b style={{ color: "black" }}>
                    {" "}
                    She works on a concept reversal of disease conditions and
                    cell memory deletion.
                  </b>
                </p>
                <p>
                  Her interest lies in learning different schools of Yoga and
                  different healing techniques and meditation techniques.{" "}
                  <b>Designing the corporate wellbeing programs.</b>
                </p>
              </div>
            </div>
            <div className="col-lg-5 col-md-6">
              <div className="k1" >
                <img
                  src="img/swarna1.jpeg"
                  alt="about"
                  style={{ height: "400px", marginTop: '150px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div className="about wow fadeInUp about-up2" data-wow-delay="0.1s" >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="k2"  >
                <img src="img/corp 8.jpeg" alt="about"
                  style={{ height: '400px', marginTop: '-150px' }}
                />
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="about-text1" >
                <p>
                  <b>
                    {" "}
                    She has an experience on giving talk and had done workshops
                    on various topics related to
                  </b>

                  <ul>
                    <li> Desktop Yoga</li>
                    <li> Emotional Well Being </li>
                    <li> Fertility Health </li>
                    <li> Healthy Lifestyle </li>
                    <li> Know What To Eat </li>
                    <li> Meditation </li>
                    <li> Naturopathy </li>
                    <li> Pregnancy Health </li>
                    <li> Prenatal & Antenatal Care </li>
                    <li> Pressure Threapy For Healthy Living </li>
                    <li> Sessions On Pranayama </li>
                    <li> Spine Health </li>
                    <li> Stress Deletion </li>
                    <li> Women's Health </li>
                    <li> Pediatric Health </li>
                    <li> Geriatric Health </li>
                  </ul>
                </p>
              </div>
            </div>
            <div className="col-lg-12 col-md-6">
              <div className="about-text animated-sentences-container" style={{ marginTop: '20px' }}>
                <p>
                  <b>
                    She has extensively given seminors/workshops to Various
                    corporate companies like{" "}
                  </b>
                  <br />

                  <ul className="animated-sentence  wow fadeInUp">
                    <div className=" wow fadeInUp" data-wow-delay="0.1s">
                      {" "}
                      1) ABB
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.3s">
                      {" "}
                      2) UTC Aerospace
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.6s">
                      3) Focus
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.9s">
                      {" "}
                      4) United insurance
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.12s">
                      {" "}
                      5) Taj Employees at gateway
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.15s">
                      6) ZTE Telecommunications
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.18s">
                      {" "}
                      7) Yahoo
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.21s">
                      8) Throtom
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.244s">
                      {" "}
                      9) Yahoo
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.27s">
                      {" "}
                      10) Ess & Ess developers at Mysuru
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.30s">
                      11) Global consumer Solutions
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.33s">
                      12) DNA entertainment Pvt Ltd
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.35s">
                      {" "}
                      13) Star Mach (Mach clearing solutions)
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.39s">
                      {" "}
                      14) Kronos
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.44s">
                      {" "}
                      15) Volvo
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.49s">
                      16) Doonas
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.53s">
                      17) Sygene (BIOCON)
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.58s">
                      {" "}
                      18) Knolskape
                      <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.60s">
                      {" "}
                      19) Arcadis
                      <br />{" "}
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.65s">
                      {" "}
                      20) Sage Intacct <br />
                    </div>
                    <div className=" wow fadeInUp" data-wow-delay="0.65s">
                      {" "}
                      21) One Advanced  & many more <br />
                    </div>
                    <div> </div>
                  </ul>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
