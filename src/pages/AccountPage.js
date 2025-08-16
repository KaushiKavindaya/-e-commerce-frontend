// src/pages/AccountPage.js
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/AuthForm.css';

const AccountPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-banner"><h1>MY ACCOUNT</h1></div>
            <div className="auth-container">
                <div className="auth-form">
                    <h2>Welcome, {user?.name}!</h2>
                    <p>Your email: {user?.email}</p>
                    <br />
                    <button onClick={handleLogout} className="auth-button">Logout</button>
                </div>
            </div>
        </div>
    );
};
export default AccountPage;