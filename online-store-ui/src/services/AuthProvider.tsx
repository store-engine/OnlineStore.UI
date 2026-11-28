import React, { useState } from 'react';
import { AuthContext } from './AuthContext';

interface AuthProviderProps {
    token: string;
    expiration: string;
    email: string;
    roles: string;
  }

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('email'));

    const login = ({token, expiration, email, roles}: AuthProviderProps) => {
        localStorage.setItem("token", token);
        localStorage.setItem("expiration", expiration);
        localStorage.setItem("email", email);
        localStorage.setItem("roles", roles);
        setIsAuthenticated(true);
    };

    const logout = () => {        
        localStorage.removeItem('token');
        localStorage.removeItem('expiration');
        localStorage.removeItem('email');
        localStorage.removeItem('roles');
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};