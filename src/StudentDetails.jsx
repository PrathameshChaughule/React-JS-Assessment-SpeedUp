import React from "react";
import { Link, useParams } from "react-router-dom";
import "./StudentDetails.css";

const StudentDetails = () => {
  const para = useParams();
  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <div className="profile-left">
          <div className="avatar">{para.name.charAt(0)}</div>
          <h2>{para.name}</h2>
          <span className="course-tag">{para.course}</span>
        </div>

        <div className="profile-right">
          <h3>Student Information</h3>

          <div className="info-row">
            <label>Full Name :</label>
            <p>{para.name}</p>
          </div>

          <div className="info-row">
            <label>Course :</label>
            <p>{para.course}</p>
          </div>

          <div className="info-row">
            <label>Age :</label>
            <p>{para.age} Years</p>
          </div>

          <Link to="/studentList" className="back-btn">
            Back to Students
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
