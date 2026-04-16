import { Link } from "react-router-dom";

import React from 'react';


function TeacherDashboard() {
    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.title}>Teacher Control Panel</h1>
                <p style={styles.subtitle}>Welcome, manage your student records easily.</p>
            </header>
            <div style={styles.cardContainer}>
                {/* Card 1: Add Marks */}
                <Link to='/Addmarks' style={styles.link}>
                    <div style={styles.card}>
                        <div style={styles.icon}>➕</div>
                        <h3>Add Student Marks</h3>
                        <p>Entry new academic records into the database.</p>
                    </div>
                </Link>
                {/* Card 2: Show Marks (Search) */}
                <Link to='/Showmarks' style={styles.link}>
                    <div style={styles.card}>
                        <div style={styles.icon}>🔍</div>
                        <h3>Search Marks</h3>
                        <p>Find individual student report cards by Roll No.</p>
                    </div>
                </Link>
                {/* Card 3: View List (Manage) */}
                <Link to='/Viewstudentlist' style={styles.link}>
                    <div style={styles.card}>
                        <div style={styles.icon}>📋</div>
                        <h3>View Student List</h3>
                        <p>View, Edit, or Delete all student records.</p>
                    </div>
                </Link>
            </div>
        </div>
    );
}
// Inline Styles (Aap ise index.css mein bhi daal sakte hain)
const styles = {
    container: {
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f4f7f6',
        minHeight: '100vh',
        padding: '40px 20px',
    },
    header: {
        textAlign: 'center',
        marginBottom: '50px',
    },
    title: {
        color: '#008080',
        fontSize: '2.5rem',
        margin: '0',
    },
    subtitle: {
        color: '#666',
    },
    cardContainer: {
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        flexWrap: 'wrap',
    },
    link: {
        textDecoration: 'none',
        color: 'inherit',
    },
    card: {
        backgroundColor: '#fff',
        width: '250px',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        textAlign: 'center',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer',
        border: '1px solid #eee',
    },
    icon: {
        fontSize: '40px',
        marginBottom: '15px',
    }
};

export default TeacherDashboard;