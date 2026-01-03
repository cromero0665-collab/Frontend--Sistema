import { useEffect, useState } from "react";
import { IonIcon } from "@ionic/react";
import { createOutline, trashOutline } from "ionicons/icons";

const ListaProductos = () => {
  const [productos, setProductos] = useState([]);
  const [productoEdit, setProductoEdit] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [productoEliminar, setProductoEliminar] = useState(null);

  // Obtener productos
  const fetchProductos = async () => {
    try {
      const res = await fetch("http://localhost:3000/productos");
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error("Error al obtener productos", error);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  // Guardar edición
  const guardarEdicion = async () => {
    try {
      await fetch(`http://localhost:3000/productos/${productoEdit.id_producto}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productoEdit),
      });
      setProductoEdit(null);
      fetchProductos();
    } catch (error) {
      console.error("Error al editar producto", error);
    }
  };

  // Eliminar producto
  const eliminarProducto = async () => {
    try {
      await fetch(`http://localhost:3000/productos/${productoEliminar.id_producto}`, {
        method: "DELETE",
      });
      setShowModal(false);
      setProductoEliminar(null);
      fetchProductos();
    } catch (error) {
      console.error("Error al eliminar producto", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Lista de Productos</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full text-left">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Descripción</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id_producto} className="border-t">
                <td className="p-3">{p.id_producto}</td>
                <td className="p-3">{p.nombre_producto}</td>
                <td className="p-3">{p.descripcion}</td>
                <td className="p-3">${p.precio}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3">{p.estado}</td>
                <td className="p-3 flex gap-2 justify-center">
                  <button
                    onClick={() => setProductoEdit(p)}
                    className="p-2 bg-amber-400 rounded hover:bg-amber-300 cursor-pointer"
                  >
                    <IonIcon icon={createOutline} />
                  </button>
                  <button
                    onClick={() => {
                      setProductoEliminar(p);
                      setShowModal(true);
                    }}
                    className="p-2 bg-red-400 rounded hover:bg-red-300 cursor-pointer"
                  >
                    <IonIcon icon={trashOutline} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal editar */}
      {productoEdit && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl font-semibold mb-4">Editar Producto</h2>
            <input
              className="w-full mb-2 border p-2 rounded"
              value={productoEdit.nombre_producto}
              onChange={(e) =>
                setProductoEdit({ ...productoEdit, nombre_producto: e.target.value })
              }
            />
            <input
              className="w-full mb-2 border p-2 rounded"
              value={productoEdit.descripcion}
              onChange={(e) =>
                setProductoEdit({ ...productoEdit, descripcion: e.target.value })
              }
            />
            <input
              type="number"
              className="w-full mb-2 border p-2 rounded"
              value={productoEdit.precio}
              onChange={(e) =>
                setProductoEdit({ ...productoEdit, precio: e.target.value })
              }
            />
            <input
              type="number"
              className="w-full mb-4 border p-2 rounded"
              value={productoEdit.stock}
              onChange={(e) =>
                setProductoEdit({ ...productoEdit, stock: e.target.value })
              }
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setProductoEdit(null)}
                className="px-4 py-2 bg-slate-200 rounded cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={guardarEdicion}
                className="px-4 py-2 bg-indigo-500 text-white rounded cursor-pointer"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal eliminar */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-lg font-semibold mb-4">¿Eliminar producto?</h2>
            <p className="mb-6 text-slate-600">
              ¿Deseas eliminar el producto <b>{productoEliminar?.nombre_producto}</b>?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-slate-200 rounded cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={eliminarProducto}
                className="px-4 py-2 bg-red-500 text-white rounded cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaProductos;
