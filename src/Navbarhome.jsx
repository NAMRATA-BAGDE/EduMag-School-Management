import { Link } from "react-router-dom";
 export default function Navbarhome()
{

    return<>
    <nav className="navbar">
      <div className="navbar-logo">Teacher student School Managment</div>
      <ul className="navbar-links">
        <li><Link to="/"><h2>Home</h2></Link></li>
        <li><Link to="/About"><h2>About</h2></Link></li>
        <li><Link to="/Service"><h2>Service</h2></Link></li>
        <li><Link to="/Contact"><h2>Contact</h2></Link></li>
       
      </ul>
    </nav>


    </>
}