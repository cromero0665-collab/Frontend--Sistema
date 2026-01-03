import { NavLink, useNavigate } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import {
  homeOutline,
  cubeOutline,
  peopleOutline,
  logOutOutline,
  copyOutline,
  listOutline,
  statsChartOutline,
} from "ionicons/icons";

const Menu = () => {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
      isActive
        ? "bg-amber-400 text-slate-900 font-semibold"
        : "hover:bg-slate-800"
    }`;

  return (
    <aside className="h-screen w-64 bg-slate-900 text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-amber-400">FerroMax</h1>
        <p className="text-sm text-slate-400">
          Sistema de Gestión de Inventario
        </p>
      </div>

      {/* Opciones */}
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" end className={linkClass}>
          <IonIcon icon={homeOutline} />
          Dashboard
        </NavLink>

        <NavLink to="/dashboard/productos" className={linkClass}>
          <IonIcon icon={cubeOutline} />
          Productos
        </NavLink>

        <NavLink to="/dashboard/lista-productos" className={linkClass}>
          <IonIcon icon={listOutline} />
          Lista de productos
        </NavLink>

        <NavLink to="/dashboard/usuarios" className={linkClass}>
          <IonIcon icon={peopleOutline} />
          Usuarios
        </NavLink>

        <NavLink to="/dashboard/categorias" className={linkClass}>
          <IonIcon icon={copyOutline} />
          Categorias
        </NavLink>

        <NavLink to="/dashboard/movimientos" className={linkClass}>
          <IonIcon icon={statsChartOutline} />
          Movimientos
        </NavLink>
      </nav>

      {/* Cerrar sesión */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={cerrarSesion}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-400 hover:bg-slate-800 cursor-pointer"
        >
          <IonIcon icon={logOutOutline} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
};

export default Menu;
