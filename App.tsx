
import React, { ErrorInfo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Marketplace } from './pages/Marketplace';
import { BookDetails } from './pages/BookDetails';
import { Cart } from './pages/Cart';
import { Publish } from './pages/Publish';
import { Library } from './pages/Library';
import { Reader } from './pages/Reader';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { DynamicPage } from './pages/DynamicPage';
import { DevInspector } from './components/DevInspector';
import { ToastContainer } from './components/Toast';

// --- ERROR BOUNDARY ---
interface ErrorBoundaryProps {
  children?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };
  public props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.props = props;
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-center">
           <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md">
              <h2 className="text-2xl font-bold text-red-600 mb-4">Algo salió mal</h2>
              <p className="text-slate-600 mb-6">La aplicación ha encontrado un error inesperado. Hemos registrado el incidente.</p>
              <button 
                onClick={() => window.location.reload()}
                className="bg-brand-600 text-white px-6 py-2 rounded-lg hover:bg-brand-700 transition-colors"
              >
                Recargar Aplicación
              </button>
           </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode, requireAdmin?: boolean }> = ({ children, requireAdmin }) => {
  const { user } = useStore();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

function AppRoutes() {
  return (
    <>
      <Routes>
        {/* Standalone Pages */}
        <Route path="/read/:id" element={<ProtectedRoute><Reader /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        
        {/* Main Layout Pages */}
        <Route path="*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/book/:id" element={<BookDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/p/:slug" element={<DynamicPage />} />
              
              {/* User Protected */}
              <Route path="/library" element={
                <ProtectedRoute>
                  <Library />
                </ProtectedRoute>
              } />

              {/* Admin Protected */}
              <Route path="/admin" element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/publish" element={
                <ProtectedRoute requireAdmin>
                  <Publish />
                </ProtectedRoute>
              } />
            </Routes>
          </Layout>
        } />
      </Routes>
      <DevInspector />
      <ToastContainer />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <Router>
          <AppRoutes />
        </Router>
      </StoreProvider>
    </ErrorBoundary>
  );
}

export default App;
