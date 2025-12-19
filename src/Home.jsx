import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{
        width: "99vw",
        height: "30vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NavLink to="/studentList">
        <button
          style={{
            marginTop: "10px",
            padding: "8px 14px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "red",
            color: "white",
            cursor: "pointer",
            fontSize: "60px",
            textDecoration: "none",
          }}
        >
          Student List
        </button>
      </NavLink>
    </div>
  );
};

export default Home;
