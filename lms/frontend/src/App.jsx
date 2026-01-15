import { Routes,Route, useMatch } from "react-router-dom"
import Home from "./pages/studentpage/Home"
import CoursesList from "./pages/studentpage/CoursesList"
import CourseDetails from "./pages/studentpage/CourseDetails"
import MyEnrollments from "./pages/studentpage/MyEnrollments"
import Player from "./pages/studentpage/Player"
import Loading from "./components/students/Loading"
import Educator from './pages/educatorpage/Educator'
import DashBoard from './pages/educatorpage/DashBoard'
import MyCourses from './pages/educatorpage/MyCourses'
import AddCourse from './pages/educatorpage/AddCourse'
import StudentsEnroll from './pages/educatorpage/StudentsEnroll'
import Navbar from "./components/students/Navbar"
function App() {

  const isEducatorRoute=useMatch('/educator/*');

  return (
    <div className="text-default min-h-screen bg-white">
        {
          !isEducatorRoute && <Navbar/>
        }
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/course-list" element={<CoursesList/>}/>
            <Route path="/course-list/:input" element={<CoursesList/>}/>
            <Route path="/course/:id" element={<CourseDetails/>}/>
            <Route path="/my-enrollments" element={<MyEnrollments/>}/>
            <Route path="/player/:courseId" element={<Player/>}/>
            <Route path="/loading/:path" element={<Loading/>}/>

            {/* Educator */}

            <Route path="/educator" element={<Educator/>}>
              <Route path="educator" element={<DashBoard/>}/>
              <Route path="add-courses" element={<AddCourse/>}/>
              <Route path="my-courses" element={<MyCourses/>}/>
              <Route path="student-enrolled" element={<StudentsEnroll/>}/>
            </Route>
        </Routes>
    </div>
  )
}

export default App
