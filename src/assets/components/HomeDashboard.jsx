import { useEffect, useState } from "react";

const HomeDashboard = () => {
  const [data, setData] = useState(null);

  const fetchDashboard = async () => {
    try {
      const res = await fetch("http://localhost:3000/dashboard/resumen");
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Error cargando dashboard", error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (!data) {
    return <p className="p-6">Cargando información...</p>;
  }

  return (
    <div className="p-6 space-y-6">
      {/* TÍTULO */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-500">
          Resumen general del sistema de inventario
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Productos" value={data.totalProductos} />
        <Card title="Categorías" value={data.totalCategorias} />
        <Card title="Usuarios" value={data.totalUsuarios} />
        <Card title="Stock bajo" value={data.productosStockBajo} />
        <Card title="Sin stock" value={data.productosSinStock} />
      </div>

      {/* LISTAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Últimos productos */}
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="font-semibold mb-3">Últimos productos</h2>
          <ul className="space-y-2">
            {data.ultimosProductos.map((p, i) => (
              <li key={i} className="flex justify-between border-b pb-1">
                <span>{p.nombre_producto}</span>
                <span className="text-slate-500">Stock: {p.stock}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Últimos usuarios */}
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="font-semibold mb-3">Últimos usuarios</h2>
          <ul className="space-y-2">
            {data.ultimosUsuarios.map((u, i) => (
              <li key={i} className="border-b pb-1">
                {u.nombre} {u.apellido}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-white rounded-xl shadow p-6">
    <p className="text-slate-500">{title}</p>
    <h2 className="text-3xl font-bold mt-2">{value}</h2>
  </div>
);

export default HomeDashboard;
