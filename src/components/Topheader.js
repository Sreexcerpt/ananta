import React from "react";
import { Link } from 'react-router-dom';
import { FaPhone } from "react-icons/fa6";
import { FaYoutube } from 'react-icons/fa';
import { FaRegClock } from 'react-icons/fa';
const Topheader = () => {
    return (

        <>
            <div className="top-bar d-none d-md-block" style={{ backgroundColor: "#24444f" }}>
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-8">
                            <div className="top-bar-left">
                                <div className="text">
                                    <FaRegClock size={15} color="white" />
                                    <h2>8:00 - 6:00</h2>
                                    <p>Mon - Sat</p>
                                </div>
                                <div className="text">
                                    <FaPhone style={{ fontSize: "12px", color: "white" }} />
                                    <span></span>
                                    <h2 style={{ marginLeft: '6px' }}>+91 6366889406</h2>
                                    <p>For Appointment</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <Link target="_blank" to="https://www.google.com/search?q=Dr.+Swarna+Gowri+BNYS+Yoga+and+Naturopathy%2C+Acupuncturist&rlz=1C1CHWL_enIN1002IN1016&oq=Dr.+Swarna+Gowri+&gs_lcrp=EgZjaHJvbWUqBggCEEUYOzIGCAAQRRg5MggIARAAGBYYHjIGCAIQRRg7MgYIAxBFGDsyBggEEEUYPNIBCDQ5OTlqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8">
                                <button className="learm_more_button" style={{ fontFamily: "Open Sans,Sans Serif", marginTop: '0px', marginLeft: '230px' }}>
                                    Reviews<span style={{ color: "black", fontSize: '20px' }}>*</span>
                                </button>
                            </Link>
                            <div className="social" style={{ marginLeft: '10px', marginTop: '-36px' }}>
                                <a href="https://www.youtube.com/watch?v=0VXeYTuFEmk" rel="noreferrer" target="_blank"> <FaYoutube size={30} /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Topheader;