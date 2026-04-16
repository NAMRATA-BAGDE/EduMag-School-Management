// Service.jsx ke sabse upar check karein
import './App.css'; 

const Service = () => {
  return (
    <div className="service-container">
      <h1 class='servc'>Our Premium Services</h1>
      
      <div className="service-grid">
        {/* Card 1 */}
        <div className="service-card">
          <h3>Student Profiles</h3>
          <p>Easily manage and update student records in one centralized place.</p>
        </div>

        {/* Card 2 */}
        <div className="service-card">
          <h3>Attendance Tracking</h3>
          <p>Mark and monitor daily attendance with real-time reports.</p>
        </div>

        {/* Card 3 */}
        <div className="service-card">
          <h3>Performance Reports</h3>
          <p>Analyze student progress with interactive charts and metrics.</p>
        </div>
      </div>
    </div>
  );
};

export default Service;