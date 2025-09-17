import React, { useState, useEffect } from "react";
import './Appointment.css';  // Assuming your CSS is in a file named App.css

const Appointment = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scrolls to the top of the page
  }, []);

  const [status, setStatus] = useState("Submit");
  const [info, setInfo] = useState({ firstName: '', secondName: '', mobilenumber: '', email: '', service: '', gender: '', age: '', complaints: '' });

  const handleChange = (event) => {
    setInfo({
      ...info,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(info);
    setStatus("Sending...");

    await fetch("/api/testiMonialspage", {
      method: "POST",
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Accept': 'application/json',
        'Content-Type': 'application/json;charset=utf-8',
      },
      body: JSON.stringify(info),
    });

    console.log(info);
    setStatus("Book an Appointment");
    setInfo({ firstName: '', secondName: '', mobilenumber: '', email: '', service: '', gender: '', age: '', complaints: '' });
    // let result = await response.json();
  };

  return (
    <div className="row justify-content-center bg-appointment mx-0 wow fadeInUp" data-wow-delay="0.5s">
      <div className="col-lg-6 py-5">
        <div className="p-4" style={{ background: "rgba(33, 30, 28, 0.7)" }}>
          <h1 className="text-white text-center mb-2" style={{marginTop:'40px'}}>Make Appointment</h1>
          <form className='col-sm-10 mx-auto' onSubmit={handleSubmit}>
            <div className="form-row position-relative">
              <div className="form-group col-md-6" style={{ backgroundColor: "white" }}>
                <input
                  type="text"
                  className="form-control bg-transparent p-4"
                  name="firstName"
                  pattern="[A-Za-z]+"
                  id="firstName"
                  placeholder=" First Name"
                  required="required"
                  value={info.firstName}
                  onChange={handleChange}
                />
              </div>
              <div className="divider-vertical"></div>
              <div className="form-group col-md-6" style={{ backgroundColor: "white" }}>
                <input
                  type="text"
                  className="form-control bg-transparent p-4"
                  name="secondName"
                  pattern="[A-Za-z]+"
                  id="secondName"
                  placeholder=" Second Name"
                  required="required"
                  value={info.secondName}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-row position-relative">
              <div className="form-group col-md-6" style={{ backgroundColor: "white" }}>
                <input
                  type="email"
                  className="form-control bg-transparent p-4"
                  name="email"
                  id="email"
                  placeholder=" Email"
                  required="required"
                  value={info.email}
                  onChange={handleChange}
                />
              </div>
              <div className="divider-vertical"></div>
              <div className="form-group col-md-6" style={{ backgroundColor: "white" }}>
                <input
                  type="tel"
                  className="form-control bg-transparent p-4"
                  name="mobilenumber"
                  id="mobilenumber"
                  pattern="[0-9]{10}"
                  placeholder="Phone"
                  value={info.mobilenumber}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-row position-relative">
              <div className="form-group col-md-6" style={{ backgroundColor: "white" }}>
                <input
                  type="number"
                  className="form-control bg-transparent p-4"
                  name="age"
                  id="age"
                  placeholder="Age"
                  required="required"
                  value={info.age}
                  onChange={handleChange}
                />
              </div>
              <div className="divider-vertical"></div>
              <div className="form-group col-md-6" style={{ backgroundColor: "white" }}>
                <select
                  className="custom-select bg-transparent px-4"
                  name="gender"
                  id="gender"
                  style={{ height: "47px", color: "gray" }}
                  value={info.gender}
                  onChange={handleChange}
                >
                  <option selected>Select Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Others">Others</option>
                </select>
              </div>
            </div>
            <div className="form-group" style={{ backgroundColor: "white" }}>
              <select
                className="custom-select bg-transparent px-4"
                name="service"
                id="service"
                style={{ height: "47px", color: "gray" }}
                value={info.service}
                onChange={handleChange}
              >
                <option selected>Select A Service</option>
                <option value="Consultation">Consultation</option>
                <option value="Healthy Lifestyle">Healthy Lifestyle</option>
                <option value="Diet and Food Therapy">Diet and Food Therapy</option>
                <option value="Counseling">Counseling</option>
                <option value="Acupuncture">Acupuncture</option>
                <option value="Training on Yoga">Training on Yoga</option>
                <option value="Seminars to Corporate">Seminars to Corporate</option>
                <option value="Stress Deletion">Stress Deletion</option>
              </select>
            </div>
            <div className="form-group" style={{ backgroundColor: "white" }}>
              <textarea
                className="form-control bg-transparent p-4"
                name="complaints"
                id="complaints"
                placeholder="Write your complaints here"
                value={info.complaints}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="form-row">
              <div className="col-sm-12">
                <button className="btn btn-primary btn-block" type="submit" style={{ height: "47px", color: "white" }}>
                  {status}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
