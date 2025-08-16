import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/AuthForm.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors(null);
        setIsSubmitting(true);
        try {
            await login(email, password);
            navigate('/account');
        } catch (err) {
            if (err.response && err.response.status === 422) {
                setErrors(err.response.data.errors);
            } else if (err.response && err.response.data.message) {
                setErrors({ general: [err.response.data.message] });
            } else {
                setErrors({ general: ['An unexpected error occurred. Please try again.'] });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-banner"><h1>LOGIN</h1><p>HOME {' > '} LOGIN</p></div>
            <div className="auth-container">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2>Log in</h2>
                    {errors?.general && <p className="error-message">{errors.general[0]}</p>}
                    <div className="form-group">
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email address" required />
                        {errors?.email && <span className="validation-error">{errors.email[0]}</span>}
                    </div>
                    <div className="form-group">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                         {errors?.password && <span className="validation-error">{errors.password[0]}</span>}
                    </div>
                    <button type="submit" className="auth-button" disabled={isSubmitting}>
                        {isSubmitting ? 'Logging in...' : 'Log in'}
                    </button>
                    <p className="auth-link">Don't have an account? <Link to="/register">Sign up</Link></p>
                </form>
            </div>
        </div>
    );
};
export default LoginPage;