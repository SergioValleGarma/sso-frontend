import { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from "jwt-decode";
import api from '../api/axiosConfig';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Verificar si hay sesión activa al recargar página
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Mapear los claims raros de Microsoft a nombres simples
                const userData = {
                    id: decoded.uid,
                    email: decoded.email,
                    role: decoded["[http://schemas.microsoft.com/ws/2008/06/identity/claims/role](http://schemas.microsoft.com/ws/2008/06/identity/claims/role)"]
                };
                setUser(userData);
            } catch (error) {
                localStorage.removeItem('token');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/Auth/login', { email, password });
            const { token } = response.data;
            
            localStorage.setItem('token', token);
            
            const decoded = jwtDecode(token);
            setUser({
                id: decoded.uid,
                email: decoded.email,
                role: decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]
            });
            return true;
        } catch (error) {
            console.error("Login fallido", error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
