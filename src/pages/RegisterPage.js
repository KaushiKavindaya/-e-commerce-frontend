import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/AuthForm.css';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [errors, setErrors] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors(null);
        if (password !== passwordConfirmation) {
            return setErrors({ password_confirmation: ['Passwords do not match.'] });
        }
        setIsSubmitting(true);
        try {
            await register(name, email, password, passwordConfirmation);
            navigate('/account');
        } catch (err) {
            if (err.response && err.response.status === 422) {
                setErrors(err.response.data.errors);
            } else {
                setErrors({ general: ['Failed to register. Please try again.'] });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-banner"><h1>REGISTER</h1><p>HOME {' > '} REGISTER</p></div>
            <div className="auth-container">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2>Sign up</h2>
                    {errors?.general && <p className="error-message">{errors.general[0]}</p>}
                    <div className="form-group">
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
                        {errors?.name && <span className="validation-error">{errors.name[0]}</span>}
                    </div>
                    <div className="form-group">
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" required />
                        {errors?.email && <span className="validation-error">{errors.email[0]}</span>}
                    </div>
                    <div className="form-group">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                        {errors?.password && <span className="validation-error">{errors.password[0]}</span>}
                    </div>
                    <div className="form-group">
                        <input type="password" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} placeholder="Confirm Password" required />
                        {errors?.password_confirmation && <span className="validation-error">{errors.password_confirmation[0]}</span>}
                    </div>
                    <button type="submit" className="auth-button" disabled={isSubmitting}>
                        {isSubmitting ? 'Signing up...' : 'Sign up'}
                    </button>
                    <p className="auth-link">Already have an account? <Link to="/login">Log in</Link></p>
                </form>
            </div>
        </div>
    );
};
export default RegisterPage;