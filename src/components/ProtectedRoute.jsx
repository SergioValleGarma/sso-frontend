import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children, requiredRole }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Cargando...</div>;
    
    if (!user) {
        return <Navigate to="/" />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return <div className="text-center mt-10 text-red-600">No tienes permisos (Rol requerido: {requiredRole})</div>;
    }

    return children;
};