import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios'; // Import the main axios library
import api from '../services/api'; // Import our pre-configured instance

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On initial app load, check if the user is already logged in
    useEffect(() => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            // If token exists, verify the user with the backend
            api.get('/user').then(response => {
                setUser(response.data);
            }).catch(() => {
                // If token is invalid, remove it
                localStorage.removeItem('auth_token');
            }).finally(() => {
                // Done checking, so we can now show the app
                setLoading(false);
            });
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        // STEP 1: Get the CSRF cookie. This is a "web" route, not an "api" route.
        // We make a direct axios call to the non-api-prefixed URL.
        await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie');

        // STEP 2: Now perform the actual login request using our pre-configured "api" instance.
        const response = await api.post('/login', { email, password });

        localStorage.setItem('auth_token', response.data.access_token);
        setUser(response.data.user);
        return response.data;
    };

    const register = async (name, email, password, password_confirmation) => {
        // STEP 1: Get the CSRF cookie.
        await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie');
        
        // STEP 2: Perform the registration.
        const response = await api.post('/register', { name, email, password, password_confirmation });

        localStorage.setItem('auth_token', response.data.access_token);
        setUser(response.data.user);
        return response.data;
    };

    const logout = async () => {
        if(user) {
            await api.post('/logout');
            localStorage.removeItem('auth_token');
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {/* Don't render the app until the initial user check is complete */}
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);