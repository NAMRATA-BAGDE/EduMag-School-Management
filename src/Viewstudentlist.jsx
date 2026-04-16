import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Viewstudentlist() {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:8000/view-list.php')
            .then(res => res.json())
            .then(json => setStudents(json))
            .catch(err => console.log("Error fetching data:", err));
    }, []);

    //button actions
    const handleDelete = (rollno) => {
    if(window.confirm("Kya aap sach mein delete karna chahte hain?")) {
        fetch(`http://localhost:8000/Deletemarks.php?rollno=${encodeURIComponent(rollno)}`)
        .then(res => res.json())
        .then(data => {
            alert(data.result);
            window.location.reload(); 
        });
    }
}       
          const handleEdit = (student) => {
    const newEng = prompt("Enter New English Marks:", student.English);
    const newMath = prompt("Enter New Mathematics Marks:", student.Mathematics);
    const newSci = prompt("Enter New Science Marks:", student.Science);

    // Agar user ne Cancel nahi kiya hai toh API call karein
    if (newEng !== null && newMath !== null && newSci !== null) {
        fetch(`http://localhost:8000/Updatemarks.php?rollno=${encodeURIComponent(student.rollno)}&English=${encodeURIComponent(newEng)}&Mathematics=${encodeURIComponent(newMath)}&Science=${encodeURIComponent(newSci)}`)
            .then(res => res.json())
            .then(data => {
                alert(data.result); // Success message dikhayega
                window.location.reload(); // Table refresh karne ke liye
            })
            .catch(err => console.log("Update Error:", err));
    }
};

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2 style={{ color: 'black', fontWeight: 'bold' }}>All Students Marks List</h2>
            
            <table border="1" style={{ margin: 'auto', width: '80%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#008080', color: 'white' }}>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>English</th>
                        <th>Mathematics</th>
                        <th>Science</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.length > 0 ? (
                        students.map((student, index) => (
                            <tr key={index}>
                                <td>{student.rollno}</td>
                                <td>{student.name}</td>
                                <td>{student.English}</td>
                                <td>{student.Mathematics}</td>
                                <td>{student.Science}</td>
                                <td>
                                     <button onClick={() => handleEdit(student)} style={{ backgroundColor: 'orange', marginRight: '5px' }}>Edit</button>
                                      <button onClick={() => handleDelete(student.rollno)} style={{ backgroundColor: 'red', color: 'white' }}>Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr><td colSpan="6">No data found</td></tr>
                    )}
                </tbody>
            </table>
            <br />
            <button onClick={() => navigate(-1)}>Back to Dashboard</button>
        </div>
    );
}

export default Viewstudentlist;