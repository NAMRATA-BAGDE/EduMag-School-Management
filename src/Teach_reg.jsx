import { useState } from 'react';
import './index.css'; // CSS file ko import 

function Teach_reg() {
    var [teachname, setteachname] = useState("");
    var [email, setemail] = useState("");
    var [department, setdepartment] = useState("");
    var [password, setpassword] = useState("");
    var [msg, setmsg] = useState("");

    function Show() {
        fetch(`http://localhost:8000/teacher_reg.php`, {
            method: "POST",
            headers: {
                'Content-Type': "application/x-www-form-urlencoded"
            },
            body: `username=${encodeURIComponent(teachname)}&email=${encodeURIComponent(email)}&department=${encodeURIComponent(department)}&password=${encodeURIComponent(password)}`
        })
        .then(res => res.json())
        .then(json => {
            setmsg(json.result);
            console.log(json);
        })
    }

    return (
        <div className="teacher-reg-container">
            <div className="reg-card">
                <h1>Teacher Registration</h1>
                <p className="subtitle">Create a new teacher account for Edumag</p>
                
                <div className="form-group">
                    <label>Teacher Username</label>
                    <input type='text' placeholder="Enter full name" onChange={(e) => setteachname(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Teacher Email</label>
                    <input type='email' placeholder="example@edumag.com" onChange={(e) => setemail(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Department</label>
                    <input type='text' placeholder="e.g. Computer Science" onChange={(e) => setdepartment(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type='password' placeholder="••••••••" onChange={(e) => setpassword(e.target.value)} />
                </div>

                <button className="save-btn" onClick={Show}>SAVE REGISTRATION</button>

                {msg && <div className="message-box">{msg}</div>}
            </div>
        </div>
    );
}

export default Teach_reg;