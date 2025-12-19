import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StudentList.css";

const StudentList = () => {
  const initialStudents = [
    { id: 1, name: "Amit", course: "React", age: 22 },
    { id: 2, name: "Sumit", course: "Node", age: 23 },
    { id: 3, name: "Sanket", course: "React", age: 21 },
    { id: 4, name: "Pratik", course: "JavaScript", age: 22 },
    { id: 5, name: "Rohit", course: "Node", age: 24 },
    { id: 6, name: "Kunal", course: "React", age: 20 },
    { id: 7, name: "Aditya", course: "Java", age: 23 },
    { id: 8, name: "Pooja", course: "JavaScript", age: 21 },
    { id: 9, name: "Neha", course: "React", age: 22 },
    { id: 10, name: "Sneha", course: "Node", age: 24 },
    { id: 11, name: "Akash", course: "Java", age: 25 },
    { id: 12, name: "Rahul", course: "React", age: 23 },
    { id: 13, name: "Ankit", course: "JavaScript", age: 21 },
    { id: 14, name: "Priya", course: "Node", age: 22 },
    { id: 15, name: "Vikas", course: "React", age: 24 },
  ];
  const [data, setData] = useState(initialStudents);
  const [filter, setFilter] = useState("ALL");
  const nav = useNavigate();

  const filteredData =
    filter === "ALL" ? data : data.filter((s) => s.course === filter);

  return (
    <div className="filter-section">
      <h2 className="filter-title">Students List</h2>

      <div className="filter-buttons">
        <button onClick={() => setFilter("ALL")}>All</button>
        <button onClick={() => setFilter("React")}>React</button>
        <button onClick={() => setFilter("Node")}>Node</button>
        <button onClick={() => setFilter("JavaScript")}>JavaScript</button>
      </div>

      <div className="card-container">
        {filteredData.map((val) => (
          <div className="student-card">
            <h3 className="student-name">{val.name}</h3>
            <p>
              <strong>Course:</strong> {val.course}
            </p>
            <p>
              <strong>Age:</strong> {val.age}
            </p>

            <button
              onClick={() => {
                nav(`/studentDetails/${val.name}/${val.course}/${val.age}`);
              }}
              className="view-btn"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
      <Link
        to="/"
        style={{
          position: "absolute",
          top: "35px",
          right: "50px",
          marginTop: "10px",
          padding: "8px 14px",
          border: "none",
          borderRadius: "6px",
          backgroundColor: "red",
          color: "white",
          cursor: "pointer",
          fontSize: "14px",
          textDecoration: "none",
        }}
      >
        Home
      </Link>
    </div>
  );
};

export default StudentList;
