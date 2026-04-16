import { useState } from 'react';

function Stu_reg() {
    // States for all columns
    const [rollno, setrollno] = useState("");
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [department, setdepartment] = useState("");
    const [password, setpassword] = useState("");

    const handleSave = () => {
        // POST request for security and data handling
        fetch("http://localhost/php/Api_project/student_reg.php", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            // Sending data in the body
            body: `rollno=${rollno}&name=${name}&email=${email}&department=${department}&password=${password}`
        })
        .then(res => res.json())
        .then(json => {
            alert(json.result); // Alert user if success or error
            console.log(json);
        })
        .catch(err => console.error("Error:", err));
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <h1>Student Registration page</h1>
            <div style={{ display: 'inline-block', textAlign: 'left', padding: '20px', border: '1px solid #ccc' }}>
                Student roll_no: <br/><input type='text' onChange={(e) => setrollno(e.target.value)}/><br/><br/>
                Student name: <br/><input type='text' onChange={(e) => setname(e.target.value)}/><br/><br/>
                Student email: <br/><input type='email' onChange={(e) => setemail(e.target.value)}/><br/><br/>
                Student Department: <br/><input type='text' onChange={(e) => setdepartment(e.target.value)}/><br/><br/>
                Student password: <br/><input type='password' onChange={(e) => setpassword(e.target.value)}/><br/><br/>
                <button onClick={handleSave} style={{ width: '100%', padding: '10px', background: '#008080', color: 'white', border: 'none' }}>
                    Save Data
                </button>
            </div>
        </div>
    );
}

export default Stu_reg;