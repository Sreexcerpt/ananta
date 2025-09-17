import React from 'react';
import { Link } from 'react-router-dom';
import './Doctorteam.css'; // Import the CSS file
const TeamMember = ({ name, degree, title, description, additionalContent, image }) => {
   return (
        <div className="col-lg-4 col-md-4 wow fadeInUp" data-wow-delay="0.0s">
            <div className="team-item">
                <div className="team-img">
                    <img src={image} alt="team member" height={320} width={320} />
                </div>
                <div className="team-text">
                    <h2>{name}</h2>

                    <p style={{ fontWeight: 'bold', color: 'black' }}>{title}</p><p>{degree}</p>
                    <p>{description}</p>

                    <Link to='/staff' ><button>Read More...</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

class Doctorteam extends React.Component {
    render() {
        return (
            <div>
                {/* Team Start */}
                <div className="team">
                    <div className="container">
                        <div className="section-header text-center wow zoomIn" data-wow-delay="0.1s">
                            <p>Our Team</p>
                            <h2>Consultants</h2>
                        </div>
                        <div className="row">
                            <TeamMember
                                name="Dr. Swarna Gowri"
                                degree="BNYS, PGDHHM"
                                title="Founder"
                                 image="./DoctorTeam/swarna.jpeg"
                            />
                            <TeamMember
                                name="Dr. Akshata. Hallikeri"
                                degree="BNYS"
                                title="."
                                image="./DoctorTeam/Akshata.jpeg"
                            />
                            <TeamMember
                                name="Dr. Poornima BK"
                                degree="BNYS"
                                title="."
                                image="./DoctorTeam/Poornima.jpeg"
                            />
                        </div>
                        <div className="row">
                            <TeamMember
                                name="Dr. Vrisheeka Suresh"
                                degree="BNYS"
                                title="."
                                image="./DoctorTeam/Vireeshka.jpeg"
                            />
                            <TeamMember
                                name="Dr. Rashmi Bilki"
                                degree="BNYS"
                                title="."
                                 image="./DoctorTeam/Rashmi.jpg"
                            />

                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Doctorteam;
