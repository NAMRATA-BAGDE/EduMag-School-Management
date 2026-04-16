import React from 'react';
import { Link } from "react-router-dom";
import './Home.css';

export default function Home() {
    return (
        <div className="home-wrapper">
            <div className="hero-section">
                <h1>Welcome to Edumag</h1>
                <p>Your Smart Education Manager for Modern Schools.</p>
                <div className="hero-buttons">
                    <Link to='/Teacher' className="main-btn">Teacher Portal</Link>
                    <Link to='/student' className="main-btn student-btn">Student Portal</Link>
                </div>
            </div>
            <div className="about-container">
                <div className="about-text">
                    <h2>About Edumag</h2>
                    <p>
                        Edumag is a complete solution for managing school activities. 
                        It helps teachers to manage marks and attendance easily, 
                        while students can view their reports and updates in one click. 
                        Our goal is to make education management simple and digital.
                    </p>
                </div>
                <div className="about-image">
                   <img src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Education" />
                </div>
            </div>
            <div className="info-footer">
                <p>© 2026 Edumag System | Managed by Namrata Bagde</p>
            </div>
        </div>
    );
}