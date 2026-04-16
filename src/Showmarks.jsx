import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './index.css'; // CSS file ko 

function Showmarks() {
    const navigate = useNavigate();
    const [name, setname] = useState("");
    const [rollno, setrollno] = useState("");

    function Show() {
        // API calling logic
        fetch(`http://localhost:8000/Showmarks.php?name=${encodeURIComponent(name)}&rollno=${encodeURIComponent(rollno)}`)
            .then(res => res.json())
            .then(json => {
                if (json.status === "Valid") {
                    // Success: Result milne par display page pe bhejein
                    navigate("/display-marks", { state: { student: json.data } });
                } else {
                    alert(json.result); // "Student Not Found" alert
                }
            })
            .catch(err => {
                console.log("Error:", err);
                alert("Server error, please try again later.");
            });
    }

    return (
        <div className="search-container">
            <div className="search-card">
                <div className="search-header">
                    <div className="search-icon">🔍</div>
                    <h1>Student Portal</h1>
                    <p>Enter details to check your marks</p>
                </div>

                <div className="form-group">
                    <label>Student Name</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Namrata Bagde"
                        onChange={(e) => setname(e.target.value)} 
                    />
                </div>

                <div className="form-group">
                    <label>Roll Number</label>
                    <input 
                        type="text" 
                        placeholder="Enter your roll no."
                        onChange={(e) => setrollno(e.target.value)} 
                    />
                </div>

                <button className="search-btn" onClick={Show}>VIEW MARKS</button>
                
                <div className="search-footer">
                    <p>Powered by Edumag</p>
                </div>
            </div>
        </div>
    );
}

export default Showmarks;