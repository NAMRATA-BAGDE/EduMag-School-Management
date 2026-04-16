import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbarhome from './Navbarhome'
import Home from './Home'
import About from './About'
import Service from './Service'
import Contact from './Contact'
import Teacher from './Teacher'
import Student from './Student'
import Stu_reg from './Stu_reg'
import Teach_reg from './Teach_reg'
import Addmarks from './Addmarks'
import Showmarks from './Showmarks'
import Displaymarks from './Displaymarks'


import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
import TeacherDashboard from './TeacherDashborad'
import viewstudentlist from './Viewstudentlist'
import Viewstudentlist from './Viewstudentlist'




createRoot(document.getElementById('root')).render(
 <>
      <BrowserRouter>
       <Navbarhome/>
    <Routes>
    <Route path="/" element=<Home/> />
    <Route path="/about" element=<About/> />
    <Route path="/service" element=<Service/> />
    <Route path="/contact" element=<Contact/> />
    <Route path="/teacher" element=<Teacher/> />
    <Route path="/student" element=<Student/> />
    <Route path="/teacher-dashboard" element=<TeacherDashboard/> />
    <Route path="/stu_reg" element=<Stu_reg/> />
    <Route path="/teach_reg" element=<Teach_reg/> />
    <Route path="/addmarks" element=<Addmarks/> />
    <Route path="/Showmarks" element=<Showmarks/> />
    <Route path="/display-marks" element={<Displaymarks />} />
    <Route path="/Showmarks" element=<Showmarks/> />
     <Route path="/viewstudentlist" element=<Viewstudentlist/> />

    </Routes>

    </BrowserRouter>

    </>
 
)
