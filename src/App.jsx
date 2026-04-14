import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import AuthInitializer from './components/common/AuthInitializer';
import LoginPage from './pages/LoginPage';
import Layout from './components/layout/Layout';
import Homepage from './pages/Homepage';
import GroceryPage from './pages/GroceryPage';

const App = () => (
  <BrowserRouter>
    <AuthInitializer>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/grocery" element={<GroceryPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthInitializer>
  </BrowserRouter>
);

export default App;