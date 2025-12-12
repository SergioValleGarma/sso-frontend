import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
import api from '../api/axiosConfig';

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]); // Estado para los roles
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // Hook de navegación

    const fetchData = async () => {
        try {
            // Cargar usuarios y roles en paralelo
            const [usersRes, rolesRes] = await Promise.all([
                api.get('/Users'),
                api.get('/Users/roles')
            ]);
            
            setUsers(usersRes.data);
            setRoles(rolesRes.data); // Guardar roles dinámicos
        } catch (error) {
            console.error("Error cargando datos", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleRoleChange = async (userId, newRole) => {
        const originalUsers = [...users];
        
        // Optimistic update
        setUsers(users.map(u => u.id === userId ? { ...u, roles: [newRole] } : u));

        try {
            await api.post('/Users/update-role', { userId, roleName: newRole });
        } catch (error) {
            console.error("Error actualizando rol", error);
            alert("Error al actualizar el rol");
            setUsers(originalUsers);
        }
    };

    if (loading) return <div className="p-8">Cargando panel...</div>;

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Gestión de Usuarios</h1>
                
                {/* BOTÓN VOLVER */}
                <button 
                    onClick={() => navigate('/dashboard')}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded shadow transition flex items-center"
                >
                    ⬅ Volver al Dashboard
                </button>
            </div>
            
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-800 text-white">
                        <tr>
                            <th className="py-3 px-4 text-left">Email</th>
                            <th className="py-3 px-4 text-left">Nombre</th>
                            <th className="py-3 px-4 text-left">Rol Actual</th>
                            <th className="py-3 px-4 text-left">Cambiar Rol</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {users.map(u => (
                            <tr key={u.id} className="hover:bg-gray-50">
                                <td className="py-3 px-4">{u.email}</td>
                                <td className="py-3 px-4">{u.nombre} {u.apellido}</td>
                                <td className="py-3 px-4">
                                    <span className={`px-2 py-1 rounded text-xs text-white ${u.roles.includes('Admin') ? 'bg-purple-600' : 'bg-blue-400'}`}>
                                        {u.roles[0] || 'Sin Rol'}
                                    </span>
                                </td>
                                <td className="py-3 px-4">
                                    <select 
                                        className="border rounded p-1 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={u.roles[0] || ''}
                                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                    >
                                        <option value="" disabled>Seleccionar</option>
                                        {/* Renderizar roles dinámicamente desde la BD */}
                                        {roles.map(role => (
                                            <option key={role} value={role}>
                                                {role}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}