import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Student() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = () => {
        // POST request bhej rahe hain
        fetch("http://localhost/php/Api_project/student_edumag.php", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            // Data ko body mein bhej rahe hain, URL mein nahi
            body: `name=${name}&password=${password}`
        })
        .then(res => res.json())
        .then(json => {
            if (json.result === "Valid") {
                navigate("/teacher-dashboard");
            } else {
                setMessage("Invalid Username or Password");
                alert("Login Failed!");
            }
        })
        .catch(err => console.log("Error:", err));
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Student Login</h1>
            <br />
            <b>Username: </b> 
            <input type='text' onChange={(e) => setName(e.target.value)} />
            <br /><br />
            <b>Password: </b> 
            <input type='password' onChange={(e) => setPassword(e.target.value)} />
            <br /><br />
            <button onClick={handleLogin}>Login</button>
            <br /><br />
            <p style={{ color: 'red' }}>{message}</p>
            <Link to='/stu_reg'>New User? Register here</Link>
        </div>
    );
}

export default Student;