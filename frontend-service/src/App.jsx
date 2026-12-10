import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/login';
import Register from './pages/register';
import Preflight from './pages/preflight';
import FlightSession from './pages/flight-session';
import AfterFlightReports from './pages/reports';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
        <Routes>
              {/* Public routes */}
              <Route path="/" element={<Login />} />
              <Route path="/register" element={<Register />} />
              {/* Protected routes - redirect to login if no token */}
              <Route path="/preflight" element={<ProtectedRoute><Preflight /></ProtectedRoute>} />
              <Route path="/session" element={<ProtectedRoute><FlightSession /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><AfterFlightReports /></ProtectedRoute>} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;