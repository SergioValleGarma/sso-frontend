import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [secretData, setSecretData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Probando que el token funciona
        api.get('/Secure')
            .then(res => setSecretData(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Bienvenido, {user?.email}</h1>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">
                    Cerrar Sesión
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tarjeta de Información de Usuario */}
                <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
                    <h2 className="text-xl font-bold mb-4">Tu Perfil</h2>
                    <p><strong>Rol:</strong> <span className="bg-yellow-100 px-2 py-1 rounded text-yellow-800">{user?.role}</span></p>
                    <p><strong>ID:</strong> {user?.id}</p>
                    {user?.role === 'Admin' && (
    <div className="mt-6 flex flex-wrap gap-4">
        <button 
            onClick={() => navigate('/admin/users')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow hover:bg-purple-700 font-bold flex items-center gap-2"
        >
            👥 Gestionar Usuarios
        </button>
        
        <button 
            onClick={() => navigate('/admin/roles')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 font-bold flex items-center gap-2"
        >
            🛡️ Gestionar Roles
        </button>

        <button 
            onClick={() => navigate('/admin/permissions')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 font-bold flex items-center gap-2"
        >
            🛡️ Gestionar Permisos
        </button>
    </div>
)}
                </div>

                {/* Tarjeta de Datos Protegidos desde API */}
                <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
                    <h2 className="text-xl font-bold mb-4">Datos del Servidor (Secure API)</h2>
                    {secretData ? (
                        <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-auto">
                            {JSON.stringify(secretData, null, 2)}
                        </pre>
                    ) : (
                        <p>Cargando datos protegidos...</p>
                    )}
                </div>
            </div>
        </div>
    );
}
