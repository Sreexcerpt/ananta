import React, { useEffect } from "react";
import Class from "../components/Class";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const Yoga = () => {
    useEffect(() => {
        window.scrollTo(0, 0); // Scrolls to the top of the page
    }, []);
    return (
        <>
            <div className="page-headery">
                <div className="container resposnive_breadmcrum">
                    <div className="row">
                        <div className="col-12" style={{ fontFamily: "Circular" }}>
                            <h2 >Yoga</h2>
                        </div>
                        <div className="col-12" style={{ fontFamily: "Circular" }}>
                            <a href="/" >
                                Home
                            </a>
                            <a href="/yoga">
                                <MdKeyboardDoubleArrowRight />
                                Yoga
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className=" wow fadeInUp yogatxt" data-wow-delay="0.3s" >
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-6 ">
                            <div className="about-img yoga">
                                <img
                                    src="img/c yoga 5.jpg "
                                    alt="about"
                                    data-wow-delay="0.1s"
                                    className="wow fadeInUp move-image"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="section-header text-left ">
                                <p>YOGA</p>
                                <h2>Experience Oneness</h2>
                                <br />
                            </div>
                            <div
                                className="about-text about wow fadeInUp"
                                data-wow-delay="0.4s"
                                style={{ marginTop: "-100px" }}
                            >
                                <p>
                                    <b style={{ color: "black" }}>
                                        Yoga is designed to experience the YOGA (oneness) with the
                                        SELF.
                                    </b>
                                    <br />
                                    Yoga is not just a form of exercise, it is a holistic approach
                                    to well-being that encompasses physical, mental, and spiritual
                                    health. One of the fundamental principles of yoga is the
                                    promotion of a healthy lifestyle.{" "}
                                    <b>
                                        {"  "}
                                        Yoga is just not Asanas as generally understood, Medical
                                        Yoga is for all health conditions..
                                    </b>
                                    <br />
                                    <br />
                                    <p>
                                        <b>Here at AnantaSaukhyam we undertake </b>
                                        <br />
                                        Embarking on a yoga journey can be an enriching and
                                        transformative experience. However, it's essential to start on
                                        the right path and have a clear understanding of your goals.
                                        This is where our consultation service comes in:
                                        <br />
                                    </p>
                                    <b style={{ color: "black" }}>The Yoga Approach:</b>
                                    <br />
                                    <br />
                                    <b>• Stress-Relief Asanas:</b> Our yoga instructors will teach
                                    you a series of gentle and restorative yoga poses that help
                                    release tension from the body, reduce muscle stiffness, and
                                    promote relaxation.
                                    <br />
                                    <b>• Breath Awareness:</b> Learn to harness the power of your
                                    breath to calm the mind and reduce anxiety. Pranayama will be
                                    an integral part of this program
                                    <br />
                                    <b>• Meditation and Mindfulness:</b> Explore meditation
                                    techniques that enhance your ability to stay present,
                                    cultivate inner peace, and let go of stress-inducing thoughts
                                </p>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <br />
            <br />

            <div
                className="about wow fadeInUp"
                data-wow-delay="0.1s"
                style={{ marginTop: "-60px" }}
            >
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-6">
                            <div className="about-text  wow fadeInUp" data-wow-delay="0.5s">
                                <p>
                                    <b>Here at AnantaSaukhyam we undertake. </b>
                                </p>
                                <p>
                                    <b>1. Medical Yoga:</b> Medical Yoga for all  disease
                                    conditions like Arthritis, bronchial asthma, back pain,
                                    hypertension, diabetes, migraine, anxiety depression, and rhythm
                                    disturbances to name a few.<br />
                                    <b>2. Corporate Yoga:</b> Corporate Yoga sessions to enhance employee well-being The programs/ sessions are tailor-made based on the requirement.
                                    <br />
                                    <b>3. Desktop Yoga:</b> Design to stretch at the Desk
                                    Experience the relaxation to bring efficiency to your  It enhances the quality of work. Helps in handling work pressure & enhances overall performance, by increasing concentration,awareness, & improved cognition & hand eye coordination .
                                    <br />
                                    <b>4. Fertility Yoga:</b> An integrated approach to male & female infertility issues <br />
                                    <b>5. Prenatal Yoga:</b> Prenatal yoga is designed for all the trimesters & curated to individual needs.
                                    special breathing techniques are taught for easy normal delivery .
                                    <br />
                                    <b>6. Postnatal Yoga:</b> Postnatal yoga is designed specifically for mothers to aid in their recovery and restore hormonal balance.

                                    Postnatal Yoga helps in combating challenges of the mother & to restore hormonal balance.<br />
                                    <b>7. Women's Health: </b>Women’s health addresses the various demands faced at different stages of womanhood, including PMS, PCOS, dysmenorrhea, fibroids, hormonal imbalances, and menopause.
                                    <br />
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="about-img">
                                <img
                                    src="img1/IMG_20171201_083517.jpg"
                                    alt="about"
                                    className="move-image"
                                    style={{ height: "540px" }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Class />
        </>
    );
};

export default Yoga;
