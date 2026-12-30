import './App.css'

import { Routes, Route } from "react-router";

import Courses_page from './compnents/courses/courses_page';
import MasterLaout from './layout/MasterLaout';
import NotFound from './pages/Notfound';
import SimpleLayout from './layout/SimpleLayout';
import CourseDetailsPage from './pages/courseDetailsPage';

function App() {

  return (
    <>
        <Routes>
          <Route element={<MasterLaout/>}>
            <Route path="/" element={<Courses_page />} />
            <Route path="/courses" element={<Courses_page />} />
            <Route path="/about" element={<Courses_page />} />
            <Route path="/contact" element={<Courses_page />} />
            <Route path="/courses/:id" element={<CourseDetailsPage />} />
          </Route>

          <Route element={<SimpleLayout/>}>
            <Route path="/*" element={<NotFound />} />
          </Route>
        </Routes>

    </>
  )
}

export default App;