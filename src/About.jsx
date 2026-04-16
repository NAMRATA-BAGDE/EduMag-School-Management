import React from 'react';
import { Link } from "react-router-dom";

const About = () => {
    return (
        <div style={styles.container}>
            {/* Hero Section */}
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>About Our System</h1>
                <p style={styles.heroSubtitle}>Connecting Teachers and Students through Innovation</p>
            </div>

            {/* Main Content Card */}
            <div style={styles.card}>
                <section style={styles.section}>
                    <h2 style={styles.sectionTitle}>What is this?</h2>
                    <p style={styles.text}>
                        The <strong>Student-Teacher Management System</strong> is a digital solution designed to 
                        bridge the gap between classroom teaching and administrative efficiency. 
                        It allows teachers to manage grades effortlessly while providing students 
                        instant access to their academic progress.
                    </p>
                </section>
                
                <div style={styles.techGrid}>
                    <div style={styles.techItem}>
                        <div style={styles.dot}></div>
                        <span>React.js Frontend</span>
                    </div>
                    <div style={styles.techItem}>
                        <div style={styles.dot}></div>
                        <span>PHP & API Logic</span>
                    </div>
                    <div style={styles.techItem}>
                        <div style={styles.dot}></div>
                        <span>MySQL Database</span>
                    </div>
                </div>

                <section style={styles.visionSection}>
                    <h2 style={styles.sectionTitle}>Our Vision</h2>
                    <p style={styles.text}>
                        Making education more organized, transparent, and accessible for everyone, 
                        anywhere. Built with scalability and performance in mind.
                    </p>
                </section>
            </div>

            {/* Aesthetic Footer Decor */}
            <div style={styles.footerDecor}>
                <div style={styles.line}></div>
                <p style={styles.footerText}>Optimized for Modern Learning</p>
            </div>
        </div>
    );
};

// --- CSS in JS Styles ---
const styles = {
    container: {
        backgroundColor: '#f0f4f8',
        minHeight: '100vh',
        padding: '50px 20px',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
        color: '#333',
    },
    hero: {
        textAlign: 'center',
        marginBottom: '40px',
    },
    heroTitle: {
        fontSize: '3.5rem',
        color: '#006666', // Thoda deep Teal color professional lagta hai
        margin: '0',
        fontWeight: '800',
        letterSpacing: '-1px',
    },
    heroSubtitle: {
        fontSize: '1.2rem',
        color: '#666',
        marginTop: '10px',
    },
    card: {
        maxWidth: '850px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        padding: '50px',
        borderRadius: '20px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.05)', // Soft professional shadow
        border: '1px solid #e1e8ed',
    },
    section: {
        marginBottom: '35px',
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: '1.8rem',
        color: '#008080',
        marginBottom: '15px',
        position: 'relative',
        display: 'inline-block',
    },
    text: {
        lineHeight: '1.8',
        fontSize: '1.1rem',
        color: '#555',
    },
    techGrid: {
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        margin: '40px 0',
        flexWrap: 'wrap',
    },
    techItem: {
        backgroundColor: '#e6f2f2',
        padding: '12px 25px',
        borderRadius: '50px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontWeight: '600',
        color: '#006666',
        transition: 'all 0.3s ease',
    },
    dot: {
        width: '8px',
        height: '8px',
        backgroundColor: '#008080',
        borderRadius: '50%',
    },
    visionSection: {
        textAlign: 'center',
        paddingTop: '30px',
        borderTop: '1px solid #f0f0f0',
    },
    footerDecor: {
        marginTop: '60px',
        textAlign: 'center',
    },
    line: {
        width: '60px',
        height: '4px',
        backgroundColor: '#008080',
        margin: '0 auto 15px',
        borderRadius: '2px',
    },
    footerText: {
        fontSize: '0.9rem',
        color: '#999',
        textTransform: 'uppercase',
        letterSpacing: '2px',
    }
};

export default About;