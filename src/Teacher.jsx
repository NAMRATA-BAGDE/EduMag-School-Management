import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './index.css'; 

function Teacher() {
    const [a, seta] = useState("");
    const [b, setb] = useState("");
    const [c, setc] = useState("");

    const navigate = useNavigate();

    function Show() {
        fetch("http://localhost:8000/teacher_login.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `username=${encodeURIComponent(a)}&password=${encodeURIComponent(b)}`
        })
        .then(res => res.json())
        .then(json => {
            console.log(json);
            setc(json.result);
            if (json.result === "valid") {
                navigate("/teacher-dashboard");
            } else {
                alert(json.result);
            }
        })
        .catch(err => {
            console.log(err);
            alert("Server error");
        });
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Teacher Login</h1>
                    <p>Welcome to Edumag. Please sign in to continue.</p>
                </div>

                <div className="input-group">
                    <label>Username</label>
                    <input 
                        type='text' 
                        placeholder="Enter your username"
                        onChange={(e) => seta(e.target.value)} 
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input 
                        type='password' 
                        placeholder="••••••••"
                        onChange={(e) => setb(e.target.value)} 
                    />
                </div>

                <button className="login-btn" onClick={Show}>Login</button>

                <div className="register-redirect">
                    <p>New teacher? <span>Don't have an account yet?</span></p>
                    <Link to='/Teach_reg'>
                        <button className="secondary-btn">Register Here</button>
                    </Link>
                </div>

                {c && <p className="error-text">{c}</p>}
            </div>
        </div>
    );
}

export default Teacher;