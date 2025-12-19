import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  const initialStudents = [
    { id: 1, name: "Amit", course: "React", age: 22 },
    { id: 2, name: "Sumit", course: "Node", age: 23 },
    { id: 3, name: "Sanket", course: "React", age: 21 },
    { id: 4, name: "Pratik", course: "JavaScript", age: 22 },
  ];
  const [data, setData] = useState(initialStudents);

  return (
    <div>
      <NavLink to="/studentList">
        <button>Student List</button>
      </NavLink>
    </div>
  );
};

export default Home;
