import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Showmarks() {
    const navigate = useNavigate();
    const [name, setname] = useState("");
    const [rollno, setrollno] = useState("");

    function Show() {
        fetch(`http://localhost:8000/Showmarks.php?name=${encodeURIComponent(name)}&rollno=${encodeURIComponent(rollno)}`)
            .then(res => res.json())
            .then(json => {
                if (json.status === "Valid") {
                    // Data mil gaya, ab naye page par bhejo marks ke sath
                    navigate("/display-marks", { state: { student: json.data } });
                } else {
                    alert(json.result); // "Student Not Found" alert dikhayega
                }
            })
            .catch(err => console.log("Error:", err));
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Search Student Marks</h1>
            <b>Student Name: </b>
            <input type="text" onChange={(e) => setname(e.target.value)} /><br /><br />
            <b>Roll Number: </b>
            <input type="text" onChange={(e) => setrollno(e.target.value)} /><br /><br />
            <button onClick={Show} style={{ padding: '10px 20px', cursor: 'pointer' }}>OK</button>
        </div>
    );
}

export default Showmarks;