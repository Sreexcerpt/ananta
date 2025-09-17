import React, { useState } from 'react';
const Slide = () => {
    const [isDemoOptionOpen, setDemoOptionOpen] = useState(false);

    const handleQuickOptionClick = () => {
        setDemoOptionOpen(!isDemoOptionOpen);
    };

    const [info, setInfo] = useState({ name: '', mobilenumber: '', email: '', service: '', query: '' });

    const handleChange = (event) => {
        setInfo({
            ...info,
            [event.target.name]: event.target.value
        })
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(info);


        await fetch("/api/inquiry", {
            method: "POST",
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Accept': 'application/json',
                "Content-Type": "application/json;charset=utf-8",
            },
            body: JSON.stringify(info),
        });

        console.log(info);
        setInfo({ name: '', mobilenumber: '', email: '', service: '', query: '' });
    };



    return (
        <>
            <div className={`demo-option-container ${isDemoOptionOpen ? 'open' : ''}`}>

                <div className="aeroland__toolbar">
                    <div className="inner" style={{ background: "orange", textAlign: "right" }}>


                        <button className="quick-option hint--bounce hint--left hint--black primary-color-hover-important"
                            style={{
                                color: "White",
                                transform: `rotate(180deg) ${isDemoOptionOpen ? 'rotate(90deg)' : 'rotate(90deg)'}`,
                                fontSize: "25px", // Adjust the font size as needed
                                border: "none", // Remove the border
                                background: "transparent",
                                fontWeight: "bold",
                                outline: "none", /* Remove default focus outline */
                                marginLeft: '-60px',
                                marginTop: "70px"


                            }}
                            onClick={handleQuickOptionClick}
                        >
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span role="img" aria-label="email">✉</span>
                                <span style={{ marginLeft: '26px' }}>ReachUs</span>
                            </div>
                        </button>
                    </div>

                </div>

                <div className="demo-option-wrapper">
                    <button className="quick-option hint--bounce hint--left hint--black primary-color-hover-important"
                        onClick={handleQuickOptionClick}
                    >
                        <img src="https://caddeskindia.com/wp-content/themes/caddesk_official/assets/images/Close-2-icon.png"
                            style={{ width: "20px", marginLeft: "10px", marginTop: "10px" }}
                            alt="Close"
                        />
                    </button>

                    <div className="business-solution-form-wrap mr-auto ml-auto">
                        <div className="contact-title text-center section-space--mb_40">
                            <b><h3 className="mb-10">Contact Us</h3></b>


                        </div>

                        <form action="" method="post" id="applyOnlyEnqury" onSubmit={handleSubmit} >

                            <input type="hidden" name="valid" value="false" />
                            <div class="contact-form__two">
                                <br />



                                <div class="contact-inner" style={{ width: "260px" }}>
                                    <input name="name" type="text" placeholder="Name *" required="" id="name" value={info.name} onChange={handleChange} />
                                </div>

                                <div class="contact-inner" style={{ width: "260px" }}>
                                    <input name="email" type="text" placeholder="Email id *" required="" id="name" value={info.email} onChange={handleChange} />
                                </div>
                                <div class="contact-inner" style={{ width: "260px" }}>
                                    <input name="mobilenumber" type="text" placeholder="Contact No *" required="" id="mobilenumber" value={info.mobilenumber} onChange={handleChange} />
                                </div>




                                <div class="contact-select" style={{ width: "260px" }} >

                                    <span class="inquiry" onSubmit={handleSubmit} >
                                        <select id="category" name="service" required="" value={info.service} onChange={handleChange}>
                                            <option value="">Select Any Service</option>
                                            <option value="Yoga">Yoga</option>
                                            <option value="Consultation">Consultation</option>

                                            <option value="Die">Diet</option>
                                            <option value="Acupuncture">Acupuncture</option>
                                            <option value="Counseling">Counseling</option>
                                            <option value="Training on yoga">Training on yoga</option>
                                            <option value="Seminars to Corporate">Seminars to Corporate</option>
                                            <option value="Stress Deletion">Stress Deletion</option>
                                        </select>
                                    </span>

                                </div>
                                <br />

                                <div className="contact-inner" style={{ height: "50px" }} >
                                    <textarea name="query" placeholder="Write your query..." value={info.query} onChange={handleChange}></textarea>
                                </div>




                                <br />



                                <div class="comment-submit-btn text-center" style={{ color: "#fff" }}>
                                    <button class="ht-btn ht-btn-md" type="submit" name="submitEnqury" id="submitEnqury" >Submit</button>
                                    {/* <!--  <p class="form-messege"></p> --> */}
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Slide;

