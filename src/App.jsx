import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ParcelleForm from "./pages/ParcelleForm";
import ParcelleDetail from "./pages/ParcelleDetail";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/parcelles/new"
            element={
              <ProtectedRoute>
                <ParcelleForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/parcelles/:id"
            element={
              <ProtectedRoute>
                <ParcelleDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/parcelles/:id/edit"
            element={
              <ProtectedRoute>
                <ParcelleForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
