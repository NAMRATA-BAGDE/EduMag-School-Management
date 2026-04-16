import { useLocation, useNavigate } from "react-router-dom";

function Displaymarks() {
    const location = useLocation();
    const navigate = useNavigate();
    const student = location.state?.student; // Pichle page se bheja gaya data

    if (!student) {
        return <h2>No data found. Please search again.</h2>;
    }

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2 class='str'>Student Report Card</h2>
            <table border="1" style={{ margin: 'auto', width: '60%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th>Field</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td><b>Name</b></td><td>{student.name}</td></tr>
                    <tr><td><b>Roll No</b></td><td>{student.rollno}</td></tr>
                    <tr><td><b>English</b></td><td>{student.English}</td></tr>
                    <tr><td><b>Mathematics</b></td><td>{student.Mathematics}</td></tr>
                    <tr><td><b>Science</b></td><td>{student.Science}</td></tr>
                </tbody>
            </table>
            <br />
            <button onClick={() => navigate(-1)} style={{ padding: '10px' }}>Back to Search</button>
        </div>
    );
}

export default Displaymarks;