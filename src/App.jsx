import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./assets/components/Login";
import Registro from "./assets/components/Registro";
import Dashboard from "./assets/components/Dashboard";

import HomeDashboard from "./assets/components/HomeDashboard";
import Productos from "./assets/components/Productos";
import Usuarios from "./assets/components/Usuarios";

import Categorias from "./assets/components/Categorias";
import ListaProductos from "./assets/components/ListaProductos";
import Movimientos from "./assets/components/Movimientos";

import "./App.css";

function App() {
  return (
    <div className="h-screen bg-indigo-50">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* RUTAS ANIDADAS */}
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<HomeDashboard />} />
            <Route path="productos" element={<Productos />} />
            <Route path="usuarios" element={<Usuarios />} />
            <Route path="categorias" element={<Categorias />}/>
            <Route path="lista-productos" element={<ListaProductos />}/>
            <Route path="movimientos" element={<Movimientos />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
