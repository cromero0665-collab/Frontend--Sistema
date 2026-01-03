import { Outlet } from "react-router-dom";
import Menu from "./Menu";

const Dashboard = () => {
  return (
    <div className="flex h-screen">
      {/* Menú lateral */}
      <Menu />

      {/* Contenido */}
      <main className="flex-1 bg-slate-100 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
