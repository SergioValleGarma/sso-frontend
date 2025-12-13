import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import AdminUsers from './pages/AdminUsers'; // Importar
import AdminRoles from './pages/AdminRoles';
import RolePermissions from './pages/RolePermissions';
import AdminPermissions from './pages/AdminPermissions';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute requiredRole="Admin">
                <AdminUsers />
              </ProtectedRoute>
            } 
          />
          <Route path="/admin/roles" 
          element={<ProtectedRoute requiredRole="Admin">
            <AdminRoles /></ProtectedRoute>
          } 
          />
          <Route path="/admin/roles/:roleId/permissions" 
          element={
          <ProtectedRoute requiredRole="Admin">
            <RolePermissions /></ProtectedRoute>
          } 
          />
          <Route path="/admin/permissions" 
          element={<ProtectedRoute requiredRole="Admin">
            <AdminPermissions /></ProtectedRoute>
          } 
          />
           {/* Ejemplo de ruta solo Admin */}
           {/* <Route path="/admin" element={
              <ProtectedRoute requiredRole="Admin">
                 <AdminPage /> 
              </ProtectedRoute> 
           } /> 
           */}
           
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
