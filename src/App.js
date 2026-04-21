import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CoursesHub from "./pages/CoursesHub";
import CourseDetail from "./pages/CourseDetail";
import StudentPortal from "./pages/StudentPortal";
import About from "./pages/About";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesHub />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
        <Route path="/portal" element={<StudentPortal />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
