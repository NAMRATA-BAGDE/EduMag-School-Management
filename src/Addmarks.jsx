import { useState } from "react";
import './index.css'; 

function Addmarks() {
    var [rollno, setrollno] = useState("");
    var [name, setname] = useState("");
    var [English, setEnglish] = useState("");
    var [Mathematics, setMathematics] = useState("");
    var [Science, setScience] = useState("");
    const [message, setMessage] = useState('');

    function Show() {
        fetch(`http://localhost:8000/Addmarks.php?rollno=${encodeURIComponent(rollno)}&name=${encodeURIComponent(name)}&English=${encodeURIComponent(English)}&Mathematics=${encodeURIComponent(Mathematics)}&Science=${encodeURIComponent(Science)}`)
            .then(res => res.json())
            .then(json => {
                console.log(json.result);
                setMessage("✅ Data saved successfully!");
                // 2 second baad refresh taaki next entry kar sakein
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            })
            .catch(err => {
                console.log(err);
                setMessage("❌ Error saving data. Please try again.");
            });
    }

    return (
        <div className="add-container">
            <div className="add-card">
                <div className="add-header">
                    <h1>Add Student Marks</h1>
                    <p>Enter academic details into the Edumag database</p>
                </div>

                <div className="form-section">
                    <div className="input-row">
                        <div className="form-item">
                            <label>Roll Number</label>
                            <input type='text' placeholder="e.g. 101" onChange={(e) => setrollno(e.target.value)} />
                        </div>
                        <div className="form-item">
                            <label>Student Name</label>
                            <input type='text' placeholder="Enter full name" onChange={(e) => setname(e.target.value)} />
                        </div>
                    </div>

                    <h3 className="section-title">Subject-wise Marks</h3>
                    <div className="marks-row">
                        <div className="form-item">
                            <label>English</label>
                            <input type='number' placeholder="00" onChange={(e) => setEnglish(e.target.value)} />
                        </div>
                        <div className="form-item">
                            <label>Mathematics</label>
                            <input type='number' placeholder="00" onChange={(e) => setMathematics(e.target.value)} />
                        </div>
                        <div className="form-item">
                            <label>Science</label>
                            <input type='number' placeholder="00" onChange={(e) => setScience(e.target.value)} />
                        </div>
                    </div>
                </div>

                {message && (
                    <div className={`alert-box ${message.includes('Error') ? 'error-alert' : 'success-alert'}`}>
                        {message}
                    </div>
                )}

                <button className="submit-btn" onClick={Show}>SUBMIT MARKS</button>
            </div>
        </div>
    );
}

export default Addmarks;