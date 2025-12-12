import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import AdminUsers from './pages/AdminUsers'; // Importar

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
