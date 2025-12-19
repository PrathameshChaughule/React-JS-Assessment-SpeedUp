import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import StudentList from "./StudentList";
import StudentDetails from "./StudentDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/studentList" element={<StudentList />} />
          <Route
            path="/studentDetails/:name/:course/:age"
            element={<StudentDetails />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
